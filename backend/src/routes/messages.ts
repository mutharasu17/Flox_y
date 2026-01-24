import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateJWT } from '../middleware/auth.js';
import type { AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticateJWT);

// Get conversations list
router.get('/conversations', async (req: AuthRequest, res) => {
    try {
        const userUID = req.user!.firebaseUID;
        const conversations = await prisma.conversation.findMany({
            where: {
                participants: { some: { userUID } }
            },
            include: {
                participants: {
                    where: { NOT: { userUID } },
                    include: { user: true }
                },
                messages: {
                    orderBy: { createdAt: 'desc' },
                    take: 1
                }
            },
            orderBy: { updatedAt: 'desc' }
        });
        res.json(conversations);
    } catch (error) {
        res.status(500).json({ success: false, error });
    }
});

// Get or Create conversation
router.post('/get-or-create', async (req: AuthRequest, res) => {
    try {
        const myUID = req.user!.firebaseUID;
        const { otherUID } = req.body;

        // Find existing
        const existing = await prisma.conversation.findFirst({
            where: {
                AND: [
                    { participants: { some: { userUID: myUID } } },
                    { participants: { some: { userUID: otherUID } } }
                ]
            }
        });

        if (existing) return res.json(existing);

        // Create new
        const conversation = await prisma.conversation.create({
            data: {
                participants: {
                    create: [{ userUID: myUID }, { userUID: otherUID }]
                }
            }
        });

        res.json(conversation);
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

// Send Message
router.post('/:id/messages', async (req: AuthRequest, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        const userUID = req.user!.firebaseUID;

        const message = await prisma.message.create({
            data: {
                content,
                conversationId: id,
                senderUID: userUID,
            }
        });

        await prisma.conversation.update({
            where: { id },
            data: { updatedAt: new Date() }
        });

        res.json(message);
    } catch (error) {
        res.status(400).json({ success: false, error });
    }
});

export default router;
