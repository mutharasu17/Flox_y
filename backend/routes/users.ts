import express from 'express';
import { prisma } from '../lib/prisma'; // Assumes shared prisma client setup
import { z } from 'zod';

const router = express.Router();

// Validation Schema
const usernameSchema = z.object({
    firebaseUID: z.string(),
    username: z.string().min(3).max(20).regex(/^[a-z0-9_]+$/),
    email: z.string().email().optional(),
    displayName: z.string().optional(),
});

router.post('/setup-username', async (req, res) => {
    try {
        const { firebaseUID, username, email, displayName } = usernameSchema.parse(req.body);

        // 1. Check uniqueness in backend DB
        const existingUser = await prisma.user.findUnique({
            where: { username },
        });

        if (existingUser && existingUser.firebaseUID !== firebaseUID) {
            return res.status(400).json({ success: false, message: 'Username is already taken' });
        }

        // 2. Upsert User
        // We strive to keep one User record per firebaseUID
        const user = await prisma.user.upsert({
            where: { firebaseUID },
            update: {
                username,
                // Update email/name if provided, otherwise keep existing
                ...(email ? { email } : {}),
                ...(displayName ? { displayName } : {}),
            },
            create: {
                firebaseUID,
                username,
                email: email || '',
                displayName: displayName || '',
            },
        });

        return res.json({ success: true, user });

    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ success: false, message: error.errors[0].message });
        }

        console.error('Setup Username Error:', error);

        // Handle Prisma Unique Constraint Violation explicitly if missed above
        if (error.code === 'P2002') {
            return res.status(400).json({ success: false, message: 'Username already taken (constraint).' });
        }

        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

export default router;
