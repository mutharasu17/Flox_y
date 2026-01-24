import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateJWT } from '../middleware/auth.js';
import type { AuthRequest } from '../middleware/auth.js';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

const prayerSchema = z.object({
    content: z.string().min(5),
});

// Protect all prayer routes
router.use(authenticateJWT);

// Post prayer
router.post('/', async (req: AuthRequest, res) => {
    try {
        const { content } = prayerSchema.parse(req.body);
        const userUID = req.user!.firebaseUID;

        const prayer = await prisma.prayerRequest.create({
            data: {
                content,
                authorUID: userUID,
            },
            include: {
                author: true
            }
        });

        res.json({ success: true, prayer });
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

// Get Feed
router.get('/feed', async (req: AuthRequest, res) => {
    try {
        const userUID = req.user!.firebaseUID;
        const prayers = await prisma.prayerRequest.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                author: true,
                _count: { select: { prayers: true } },
                prayers: {
                    where: { userUID },
                    take: 1
                }
            }
        });

        // Map to include 'isPrayedByMe'
        const formatted = prayers.map(p => ({
            ...p,
            isPrayedByMe: p.prayers.length > 0,
            prayCount: p._count.prayers
        }));

        res.json(formatted);
    } catch (error) {
        res.status(500).json({ success: false, error });
    }
});

// "I Prayed" action
router.post('/:id/pray', async (req: AuthRequest, res) => {
    try {
        const { id } = req.params;
        const userUID = req.user!.firebaseUID;

        const existing = await prisma.prayer.findUnique({
            where: { requestId_userUID: { requestId: id, userUID } }
        });

        if (existing) {
            await prisma.prayer.delete({ where: { id: existing.id } });
        } else {
            await prisma.prayer.create({
                data: { requestId: id, userUID }
            });
        }

        const updated = await prisma.prayerRequest.findUnique({
            where: { id },
            include: { _count: { select: { prayers: true } } }
        });

        res.json({ success: true, prayCount: updated?._count.prayers });
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

export default router;
