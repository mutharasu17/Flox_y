import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// Validation Schema
const usernameSchema = z.object({
    firebaseUID: z.string(),
    username: z.string().min(3).max(20).regex(/^[a-z0-9_]+$/),
    email: z.string().email().optional(),
    displayName: z.string().optional(),
});

router.post('/setup-username', async (req, res) => {
    console.log('--- Setup Username Started ---');
    console.log('Payload:', req.body);
    try {
        const { firebaseUID, username, email, displayName } = usernameSchema.parse(req.body);

        // 1. Check uniqueness in backend DB
        const existingUser = await prisma.user.findUnique({
            where: { username },
        });

        if (existingUser && existingUser.firebaseUID !== firebaseUID) {
            console.log('Username taken by someone else:', existingUser.firebaseUID);
            return res.status(400).json({ success: false, message: 'Username is already taken' });
        }

        // 2. Fast User Upsert - Optimized for speed
        console.log('Fast upserting user for UID:', firebaseUID);
        
        let user;
        
        try {
            // Try direct update first (most common case)
            user = await prisma.user.update({
                where: { firebaseUID },
                data: {
                    username,
                    ...(displayName ? { displayName } : {}),
                },
            });
            console.log('Updated existing user:', user.email);
        } catch (updateError: any) {
            // If user doesn't exist, create new one
            if (updateError.code === 'P2025') {
                user = await prisma.user.create({
                    data: {
                        firebaseUID,
                        username,
                        email: email || '',
                        displayName: displayName || '',
                    },
                });
                console.log('Created new user:', user.email);
            } else {
                throw updateError;
            }
        }

        console.log('Successfully set username for:', user.email);
        return res.json({ success: true, user });

    } catch (error: any) {
        if (error instanceof z.ZodError) {
            console.log('Validation Error:', error.errors[0].message);
            return res.status(400).json({ success: false, message: error.errors[0].message });
        }
        console.error('SERVER ERROR (setup-username):', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// Get profile by firebaseUID
router.get('/:firebaseUID', async (req, res) => {
    try {
        const { firebaseUID } = req.params;
        const user = await prisma.user.findUnique({
            where: { firebaseUID },
            include: {
                _count: {
                    select: { followers: true, following: true, posts: true }
                }
            }
        });

        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

export default router;
