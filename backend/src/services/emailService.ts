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
    const resetLink = `http://192.168.1.3:5001/api/auth/verify-reset?token=${token}`;

    try {
        const mailOptions = {
            from: `"FaithConnect" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: 'Reset Your FaithConnect Password',
            html: `
                <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #003366; text-align: center;">FaithConnect</h2>
                    <h3 style="text-align: center;">Password Reset Request</h3>
                    <p>We received a request to reset your password. Click the button below to continue:</p>
                    <div style="text-align: center;">
                        <a href="${resetLink}" style="display: inline-block; padding: 14px 30px; background-color: #003366; color: white; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: bold;">Reset Password</a>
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
    const verifyLink = `http://192.168.1.3:5001/api/auth/verify-email?token=${token}`;

    try {
        const mailOptions = {
            from: `"FaithConnect" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: 'Verify Your FaithConnect Account',
            html: `
                <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #003366; text-align: center;">FaithConnect</h2>
                    <h3 style="text-align: center;">Welcome!</h3>
                    <p>Please verify your email address to complete your account setup:</p>
                    <div style="text-align: center;">
                        <a href="${verifyLink}" style="display: inline-block; padding: 14px 30px; background-color: #0088cc; color: white; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: bold;">Verify Email Address</a>
                    </div>
                    <p style="font-size: 13px; color: #666; text-align: center;">If you didn't create an account, you can safely ignore this email.</p>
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
