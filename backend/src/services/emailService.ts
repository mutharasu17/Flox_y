import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

dotenv.config();
const prisma = new PrismaClient();

const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_PASS?.replace(/\s+/g, '')?.trim();

console.log('--- Email Service Init ---');
console.log('User:', gmailUser);
console.log('Pass Length:', gmailPass?.length);

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: gmailUser,
        pass: gmailPass,
    },
});

export const sendResetPasswordEmail = async (email: string, token: string) => {
    const resetLink = `faithconnect://reset-password?token=${token}`;
    const fallbackLink = `http://192.168.0.127:5001/api/auth/verify-reset?token=${token}`;
    const expoLink = `exp://192.168.0.127:8081/--/Auth/reset-password?token=${token}`;

    console.log(`📧 Attempting to send reset email to: ${email}`);
    console.log(`🔗 Link: ${expoLink}`);

    try {
        const mailOptions = {
            from: `"Floxy" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: 'Reset Your Floxy Password',
            html: `
                <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #22d3ee; text-align: center;">🌊 Floxy</h2>
                    <h3 style="text-align: center;">Password Reset Request</h3>
                    <p>We received a request to reset your password. Click the button below to continue:</p>
                    
                    <div style="text-align: center; margin: 20px 0;">
                        <a href="${expoLink}" style="display: inline-block; padding: 14px 30px; background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold;">🚀 Open in Expo</a>
                        <a href="${resetLink}" style="display: inline-block; padding: 14px 30px; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: white; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold;">📱 Open App</a>
                        <a href="${fallbackLink}" style="display: inline-block; padding: 14px 30px; background: linear-gradient(135deg, #10b981, #059669); color: white; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold;">🌐 Reset in Browser</a>
                    </div>
                    
                    <p style="font-size: 13px; color: #666; text-align: center;">
                        <strong>Try "Open in Expo" first</strong> - it should open your app directly to the reset screen!
                    </p>
                    
                    <div style="margin-top: 30px; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
                        <p style="font-size: 12px; color: #666; margin: 0;">
                            <strong>If buttons don't work:</strong><br>
                            1. Open Expo Go app<br>
                            2. Paste this link in browser: <br>
                            <code style="background: #e9ecef; padding: 2px 4px; border-radius: 3px; font-size: 11px; word-break: break-all;">${expoLink}</code>
                        </p>
                    </div>
                    
                    <p style="font-size: 13px; color: #666; text-align: center;">This link will expire in 1 hour. If you did not request this, please ignore this email.</p>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error: any) {
        console.error('Email Error:', error);
        throw error;
    }
};

export const sendVerificationEmail = async (email: string, token: string) => {
    const verifyLink = `faithconnect://verify-email?token=${token}`;
    const fallbackLink = `http://192.168.0.127:5001/api/auth/verify-email?token=${token}`;

    try {
        const mailOptions = {
            from: `"Floxy" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: 'Verify Your Floxy Account',
            html: `
                <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #22d3ee; text-align: center;">🌊 Floxy</h2>
                    <h3 style="text-align: center;">Welcome to the Community!</h3>
                    <p>Please verify your email address to complete your account setup:</p>
                    
                    <div style="text-align: center; margin: 20px 0;">
                        <a href="${verifyLink}" style="display: inline-block; padding: 14px 30px; background: linear-gradient(135deg, #22d3ee, #3b82f6); color: white; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold;">📱 Open App</a>
                        <a href="${fallbackLink}" style="display: inline-block; padding: 14px 30px; background: linear-gradient(135deg, #10b981, #059669); color: white; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold;">🌐 Verify in Browser</a>
                    </div>
                    
                    <p style="font-size: 13px; color: #666; text-align: center;">
                        <strong>Try "Open App" first</strong> - if it doesn't work, use "Verify in Browser"
                    </p>
                    
                    <div style="margin-top: 30px; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
                        <p style="font-size: 12px; color: #666; margin: 0;">
                            <strong>Manual copy:</strong><br>
                            <code style="background: #e9ecef; padding: 2px 4px; border-radius: 3px; font-size: 11px; word-break: break-all;">${fallbackLink}</code>
                        </p>
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error: any) {
        console.error('Verification Email Error:', error);
        throw error;
    }
};
