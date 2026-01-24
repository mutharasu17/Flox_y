import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateJWT } from '../middleware/auth.js';
import type { AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

// Like a sermon (Syncs Firestore ID to SQL for engagement tracking)
router.post('/:id/like', authenticateJWT, async (req: AuthRequest, res) => {
    try {
        const { id } = req.params;
        const userUID = req.user!.firebaseUID;

        const like = await prisma.sermonLike.upsert({
            where: { sermonId_userUID: { sermonId: id, userUID } },
            update: {},
            create: { sermonId: id, userUID }
        });

        res.json({ success: true, like });
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

// Unlike a sermon
router.delete('/:id/like', authenticateJWT, async (req: AuthRequest, res) => {
    try {
        const { id } = req.params;
        const userUID = req.user!.firebaseUID;

        await prisma.sermonLike.delete({
            where: { sermonId_userUID: { sermonId: id, userUID } }
        });

        res.json({ success: true });
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

export default router;
