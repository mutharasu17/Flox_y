import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// Validation Schema
const profileSchema = z.object({
    firebaseUID: z.string(),
    username: z.string()
        .min(3, "Username must be at least 3 letters")
        .max(20, "Username must be less than 20 letters")
        .regex(/^[a-z0-9_]+$/, "Only lowercase, numbers, and underscores allowed")
        .regex(/^\S+$/, "Username cannot have gaps")
        .optional(),
    email: z.string().email().optional(),
    displayName: z.string().optional(),
    bio: z.string().optional(),
    avatarUrl: z.string().optional(),
});

// Check Username Availability
router.get('/check-availability/:username', async (req, res) => {
    try {
        const { username } = req.params;
        const user = await prisma.user.findUnique({ where: { username: username.toLowerCase() } });
        return res.json({ success: true, available: !user });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// Setup Initial Username
router.post('/setup-username', async (req, res) => {
    console.log('--- Setup Username Started ---');
    try {
        const { firebaseUID, username, email, displayName, bio, avatarUrl } = profileSchema.parse(req.body);

        if (!username) {
            return res.status(400).json({ success: false, message: 'Username is required for setup' });
        }

        const existingUser = await prisma.user.findUnique({ where: { username } });

        if (existingUser && existingUser.firebaseUID !== firebaseUID) {
            return res.status(400).json({ success: false, message: 'Username is already taken' });
        }

        const user = await prisma.user.upsert({
            where: { firebaseUID },
            update: {
                username,
                ...(displayName ? { displayName } : {}),
                // @ts-ignore
                ...(bio ? { bio } : {}),
                ...(avatarUrl ? { avatarUrl } : {}),
            },
            create: {
                firebaseUID,
                username,
                email: email || '',
                displayName: displayName || '',
                // @ts-ignore
                bio: bio || '',
                avatarUrl: avatarUrl || '',
            },
        });

        return res.json({ success: true, user });
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ success: false, message: error.errors[0]?.message || 'Validation Error' });
        }
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// Update Profile - Using UPSERT to be resilient if user record is missing
router.post('/update-profile', async (req, res) => {
    console.log('--- Update Profile Started ---');
    console.log('Payload:', req.body);
    try {
        const { firebaseUID, username, displayName, bio, avatarUrl, email } = profileSchema.parse(req.body);

        if (username) {
            const existingUser = await prisma.user.findUnique({ where: { username } });
            if (existingUser && existingUser.firebaseUID !== firebaseUID) {
                return res.status(400).json({ success: false, message: 'Username taken' });
            }
        }

        const user = await prisma.user.upsert({
            where: { firebaseUID },
            update: {
                ...(username ? { username } : {}),
                ...(displayName ? { displayName } : {}),
                // @ts-ignore
                ...(bio ? { bio } : {}),
                ...(avatarUrl ? { avatarUrl } : {}),
            },
            create: {
                firebaseUID,
                username: username || `user_${Math.random().toString(36).substring(7)}`,
                email: email || '',
                displayName: displayName || '',
                bio: bio || '',
                avatarUrl: avatarUrl || '',
            }
        });

        console.log('Successfully upserted profile for:', firebaseUID);
        return res.json({ success: true, user });
    } catch (error: any) {
        console.error('SERVER ERROR (update-profile):', error);
        res.status(500).json({ success: false, message: 'Error updating profile' });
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
