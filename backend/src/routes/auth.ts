import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import crypto from 'crypto';
import { generateTokens, verifyRefreshToken } from '../utils/jwt.js';
import { sendResetPasswordEmail, sendVerificationEmail } from '../services/emailService.js';
import { firebaseAdmin } from '../config/firebase-admin.js';

const router = Router();
const prisma = new PrismaClient();

const syncSchema = z.object({
    firebaseUID: z.string(),
    email: z.string().email(),
    displayName: z.string().optional(),
});

// 1. Forgot Password - Generate custom token & send via Gmail
router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    try {
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 3600000); // 1 hour

        // Save to Prisma
        await prisma.passwordResetRequest.create({
            data: {
                email,
                token,
                expiresAt,
                status: 'SENT'
            }
        });

        // Send Email
        await sendResetPasswordEmail(email, token);

        res.json({ success: true, message: 'Reset email sent via Gmail and logged in Prisma' });
    } catch (error: any) {
        console.error('Forgot password error:', error);
        res.status(500).json({ success: false, message: 'Failed to request reset', error: error.message });
    }
});

// 2. Verify Reset Token
router.get('/verify-reset', async (req, res) => {
    const { token } = req.query;
    if (!token) return res.status(400).send('Invalid Link');

    try {
        const request = await prisma.passwordResetRequest.findUnique({
            where: { token: String(token) }
        });

        if (!request || request.used || request.expiresAt < new Date()) {
            return res.status(400).send('<h1>Link expired or already used</h1><p>Please request a new link from the app.</p>');
        }

        // Redirect to Mobile App via Deep Link
        res.redirect(`faithconnect://reset-password?token=${token}`);
    } catch (error) {
        res.status(500).send('Server Error');
    }
});

// 2.5 Actually Reset the Password
router.post('/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) return res.status(400).json({ success: false, message: 'Token and Password required' });

    try {
        const request = await prisma.passwordResetRequest.findUnique({
            where: { token: String(token) }
        });

        if (!request || request.used || request.expiresAt < new Date()) {
            return res.status(400).json({ success: false, message: 'Invalid or expired token' });
        }

        // 1. Find user in Firebase
        const user = await firebaseAdmin.auth().getUserByEmail(request.email);

        // 2. Update Firebase Password
        await firebaseAdmin.auth().updateUser(user.uid, {
            password: newPassword
        });

        // 3. Mark token as used in Prisma
        await prisma.passwordResetRequest.update({
            where: { token: String(token) },
            data: { used: true, status: 'COMPLETED' }
        });

        res.json({ success: true, message: 'Password updated successfully' });
    } catch (error: any) {
        console.error('Password Reset Final Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// 3. Request Email Verification
router.post('/request-verification', async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    try {
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 86400000); // 24 hours

        await prisma.emailVerification.create({
            data: { email, token, expiresAt }
        });

        await sendVerificationEmail(email, token);
        res.json({ success: true, message: 'Verification email sent via Gmail' });
    } catch (error) {
        console.error('Request verification error:', error);
        res.status(500).json({ success: false, message: 'Failed to send verification email' });
    }
});

// 4. Handle Email Verification Click
router.get('/verify-email', async (req, res) => {
    const { token } = req.query;
    if (!token) return res.status(400).send('Invalid verification link');

    try {
        const verification = await prisma.emailVerification.findUnique({
            where: { token: String(token) }
        });

        if (!verification || verification.used || verification.expiresAt < new Date()) {
            return res.status(400).send('Verification link expired or already used');
        }

        // Mark token as used
        await prisma.emailVerification.update({
            where: { token: String(token) },
            data: { used: true, status: 'VERIFIED' }
        });

        // Update the actual User in the User table
        await prisma.user.updateMany({
            where: { email: verification.email },
            data: {
                isVerified: true,
                verifiedAt: new Date()
            }
        });

        res.send(`
            <div style="font-family: sans-serif; text-align: center; padding-top: 50px; max-width: 500px; margin: auto;">
                <h1 style="color: #0088cc;">Email Verified!</h1>
                <p style="font-size: 18px; color: #444;">Thank you, <b>${verification.email}</b>. Your account is now fully verified.</p>
                <div style="margin-top: 30px; padding: 20px; background-color: #f0f9ff; border-radius: 10px;">
                    <p>You can now return to the <b>FaithConnect</b> app and enjoy all the features!</p>
                </div>
            </div>
        `);
    } catch (error) {
        res.status(500).send('Server Error');
    }
});

// 5. User Sync (Social Login/Signup)
router.post('/sync-firebase-user', async (req, res) => {
    try {
        const { firebaseUID, email, displayName } = syncSchema.parse(req.body);

        const user = await prisma.user.upsert({
            where: { firebaseUID },
            update: { email, displayName },
            create: { firebaseUID, email, displayName },
        });

        const tokens = generateTokens({
            userId: user.id,
            firebaseUID: user.firebaseUID,
            email: user.email,
        });

        res.json({
            success: true,
            user,
            ...tokens,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Sync failed', error });
    }
});

// 4. Token Refresh
router.post('/refresh', async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

    try {
        const decoded = verifyRefreshToken(refreshToken);
        const tokens = generateTokens({
            userId: decoded.userId,
            firebaseUID: decoded.firebaseUID,
            email: decoded.email,
        });
        res.json({ success: true, ...tokens });
    } catch (error) {
        res.status(403).json({ message: 'Invalid refresh token' });
    }
});

export default router;
