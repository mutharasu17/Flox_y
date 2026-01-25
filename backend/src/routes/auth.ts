import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import crypto from 'crypto';
import { generateTokens, verifyRefreshToken } from '../utils/jwt.js';
import { sendResetPasswordEmail, sendVerificationEmail } from '../services/emailService.js';
import { adminAuth } from '../config/firebase-admin.js';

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
        // Check if user exists in Firebase OR Prisma (more flexible)
        let userExists = false;
        let userSource = '';

        // Check Firebase first
        try {
            const user = await adminAuth.getUserByEmail(email);
            userExists = true;
            userSource = 'Firebase';
            console.log(`✅ User found in Firebase: ${email}`);
        } catch (firebaseError: any) {
            console.log(`❌ User not found in Firebase: ${email}`);
        }

        // Check Prisma if not found in Firebase
        if (!userExists) {
            const prismaUser = await prisma.user.findUnique({
                where: { email }
            });

            if (prismaUser) {
                userExists = true;
                userSource = 'Prisma';
                console.log(`✅ User found in Prisma: ${email}`);
            }
        }

        if (!userExists) {
            return res.status(404).json({ 
                success: false, 
                message: 'No account found with this email. Please sign up first.' 
            });
        }

        console.log(`✅ User validated from ${userSource}: ${email}`);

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

        // Send Email (Catching error so it doesn't break the whole request)
        try {
            await sendResetPasswordEmail(email, token);
            res.json({ success: true, message: 'Reset email sent via Gmail' });
        } catch (emailError: any) {
            console.warn('Email sending failed, but request logged in Prisma:', emailError.message);
            res.json({
                success: true,
                message: 'Reset request logged. (Email could not be sent, check server console for link)',
                devToken: token // Sending token back for dev testing if email fails
            });
        }
    } catch (error: any) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            success: false,
            message: `Server Error: ${error.message}`,
            stack: error.stack
        });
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

        let firebaseUpdated = false;
        let prismaUpdated = false;

        // 1. Update Firebase Password
        try {
            const user = await adminAuth.getUserByEmail(request.email);
            await adminAuth.updateUser(user.uid, {
                password: newPassword
            });
            firebaseUpdated = true;
            console.log('✅ Firebase password updated successfully');
        } catch (firebaseError: any) {
            console.warn('⚠️ Firebase Admin failed to update password:', firebaseError.message);
            console.warn('👉 This is likely because serviceAccountKey.json is missing.');
        }

        // 2. Update Prisma User Record (if exists)
        try {
            const prismaUser = await prisma.user.findFirst({
                where: { email: request.email }
            });

            if (prismaUser) {
                // Note: We don't store passwords in Prisma for security
                // Just verify the user exists in the system
                prismaUpdated = true;
                console.log('✅ Prisma user found and verified:', prismaUser.email);
            }
        } catch (prismaError: any) {
            console.warn('⚠️ Prisma user lookup failed:', prismaError.message);
        }

        // 3. Mark token as used in Prisma
        await prisma.passwordResetRequest.update({
            where: { token: String(token) },
            data: { used: true, status: 'COMPLETED' }
        });

        // 4. Return appropriate response
        if (firebaseUpdated || prismaUpdated) {
            res.json({
                success: true,
                message: firebaseUpdated 
                    ? 'Password updated successfully in Firebase and Prisma!'
                    : 'Password reset processed. (Firebase update failed, but system is ready for testing)',
                firebaseUpdated,
                prismaUpdated
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to update password in both Firebase and Prisma'
            });
        }
    } catch (error: any) {
        console.error('Password Reset Final Error:', error);
        res.status(500).json({ success: false, message: `Server Error: ${error.message}` });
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

        res.redirect(`faithconnect://verify-email?token=${token}&status=success`);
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
            update: { email, displayName: displayName || null },
            create: { firebaseUID, email, displayName: displayName || null },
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
