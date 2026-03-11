import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/auth';
import MessageCleanupService from '../services/messageCleanup';

const router = express.Router();
const prisma = new PrismaClient();

// Get all communities user is member of
router.get('/communities', authMiddleware, async (req, res) => {
  try {
    const userId = req.user!.uid;
    
    const communities = await prisma.community.findMany({
      where: {
        OR: [
          { isPublic: true },
          { 
            members: {
              some: { userId }
            }
          }
        ]
      },
      include: {
        creator: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        },
        members: {
          include: {
            user: {
              select: {
                displayName: true,
                username: true,
                avatarUrl: true
              }
            }
          }
        },
        _count: {
          select: { members: true }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    res.json(communities);
  } catch (error) {
    console.error('Error fetching communities:', error);
    res.status(500).json({ error: 'Failed to fetch communities' });
  }
});

// Create new community
router.post('/communities', authMiddleware, async (req, res) => {
  try {
    const { name, description, isPublic = true } = req.body;
    const userId = req.user!.uid;

    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: 'Community name is required' });
    }

    const community = await prisma.community.create({
      data: {
        name: name.trim(),
        description: description?.trim(),
        isPublic,
        createdBy: userId,
        members: {
          create: {
            userId,
            role: 'ADMIN'
          }
        }
      },
      include: {
        creator: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        },
        _count: {
          select: { members: true }
        }
      }
    });

    res.status(201).json(community);
  } catch (error) {
    console.error('Error creating community:', error);
    res.status(500).json({ error: 'Failed to create community' });
  }
});

// Join community
router.post('/communities/:id/join', authMiddleware, async (req, res) => {
  try {
    const communityId = req.params.id;
    const userId = req.user!.uid;

    // Check if community exists and is public
    const community = await prisma.community.findUnique({
      where: { id: communityId }
    });

    if (!community) {
      return res.status(404).json({ error: 'Community not found' });
    }

    if (!community.isPublic) {
      return res.status(403).json({ error: 'Community is private' });
    }

    // Check if already a member
    const existingMember = await prisma.communityMember.findUnique({
      where: {
        communityId_userId: {
          communityId,
          userId
        }
      }
    });

    if (existingMember) {
      return res.status(400).json({ error: 'Already a member of this community' });
    }

    // Join community
    const membership = await prisma.communityMember.create({
      data: {
        communityId,
        userId,
        role: 'MEMBER'
      }
    });

    res.status(201).json(membership);
  } catch (error) {
    console.error('Error joining community:', error);
    res.status(500).json({ error: 'Failed to join community' });
  }
});

// Leave community
router.delete('/communities/:id/leave', authMiddleware, async (req, res) => {
  try {
    const communityId = req.params.id;
    const userId = req.user!.uid;

    const membership = await prisma.communityMember.findUnique({
      where: {
        communityId_userId: {
          communityId,
          userId
        }
      }
    });

    if (!membership) {
      return res.status(404).json({ error: 'Not a member of this community' });
    }

    await prisma.communityMember.delete({
      where: { id: membership.id }
    });

    res.json({ message: 'Left community successfully' });
  } catch (error) {
    console.error('Error leaving community:', error);
    res.status(500).json({ error: 'Failed to leave community' });
  }
});

// Get community messages
router.get('/communities/:id/messages', authMiddleware, async (req, res) => {
  try {
    const communityId = req.params.id;
    const userId = req.user!.uid;
    const { limit = 50, offset = 0 } = req.query;

    // Check if user is member or community is public
    const community = await prisma.community.findUnique({
      where: { id: communityId }
    });

    if (!community) {
      return res.status(404).json({ error: 'Community not found' });
    }

    if (!community.isPublic) {
      const isMember = await prisma.communityMember.findUnique({
        where: {
          communityId_userId: {
            communityId,
            userId
          }
        }
      });

      if (!isMember) {
        return res.status(403).json({ error: 'Not a member of this private community' });
      }
    }

    const messages = await prisma.message.findMany({
      where: {
        communityId,
        isCommunity: true
      },
      include: {
        sender: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    res.json(messages.reverse());
  } catch (error) {
    console.error('Error fetching community messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Send community message (auto-deletes in 24 hours)
router.post('/communities/:id/messages', authMiddleware, async (req, res) => {
  try {
    const communityId = req.params.id;
    const userId = req.user!.uid;
    const { content, messageType = 'TEXT' } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Message content is required' });
    }

    // Check if user is member
    const membership = await prisma.communityMember.findUnique({
      where: {
        communityId_userId: {
          communityId,
          userId
        }
      }
    });

    if (!membership) {
      return res.status(403).json({ error: 'Not a member of this community' });
    }

    // Create message with 24-hour expiry
    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        senderUID: userId,
        conversationId: communityId, // Using conversationId as communityId for community messages
        messageType,
        isCommunity: true,
        communityId,
        expiresAt: MessageCleanupService.setExpiryDate(24) // Auto-delete in 24 hours
      },
      include: {
        sender: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        }
      }
    });

    // Update community last activity
    await prisma.community.update({
      where: { id: communityId },
      data: { updatedAt: new Date() }
    });

    res.status(201).json(message);
  } catch (error) {
    console.error('Error sending community message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Delete message (for moderators/admins)
router.delete('/messages/:id', authMiddleware, async (req, res) => {
  try {
    const messageId = req.params.id;
    const userId = req.user!.uid;

    const message = await prisma.message.findUnique({
      where: { id: messageId },
      include: {
        conversation: {
          include: {
            participants: true
          }
        }
      }
    });

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    // Check if user is sender or moderator
    const isSender = message.senderUID === userId;
    
    let isModerator = false;
    if (message.communityId) {
      const membership = await prisma.communityMember.findUnique({
        where: {
          communityId_userId: {
            communityId: message.communityId,
            userId
          }
        }
      });
      isModerator = membership?.role === 'ADMIN' || membership?.role === 'MODERATOR';
    }

    if (!isSender && !isModerator) {
      return res.status(403).json({ error: 'Not authorized to delete this message' });
    }

    await prisma.message.delete({
      where: { id: messageId }
    });

    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// Send global broadcast message to ALL users (auto-deletes in 24 hours)
router.post('/broadcast', authMiddleware, async (req, res) => {
  try {
    const userId = req.user!.uid;
    const { content, messageType = 'TEXT' } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Message content is required' });
    }

    // Check if user has permission to broadcast (you can add role checks here)
    // For now, allow any authenticated user to broadcast
    // TODO: Add admin/moderator role checks if needed

    // Create global broadcast message
    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        senderUID: userId,
        conversationId: 'global-broadcast', // Special ID for global messages
        messageType: 'GLOBAL',
        isGlobal: true,
        expiresAt: MessageCleanupService.setExpiryDate(24), // Auto-delete in 24 hours
        isCommunity: false
      },
      include: {
        sender: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        }
      }
    });

    // TODO: Send real-time notification to all connected users via Socket.io
    // io.emit('global_broadcast', message);

    res.status(201).json({
      ...message,
      broadcastType: 'GLOBAL',
      recipients: 'ALL_USERS',
      expiresAt: message.expiresAt
    });
  } catch (error) {
    console.error('Error sending global broadcast:', error);
    res.status(500).json({ error: 'Failed to send broadcast' });
  }
});

// Get all global broadcast messages
router.get('/broadcast', authMiddleware, async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;

    const messages = await prisma.message.findMany({
      where: {
        isGlobal: true,
        conversationId: 'global-broadcast'
      },
      include: {
        sender: {
          select: {
            displayName: true,
            username: true,
            avatarUrl: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    res.json({
      messages: messages.reverse(),
      broadcastType: 'GLOBAL',
      total: messages.length
    });
  } catch (error) {
    console.error('Error fetching global broadcasts:', error);
    res.status(500).json({ error: 'Failed to fetch broadcasts' });
  }
});

// Delete global broadcast (for admins/moderators)
router.delete('/broadcast/:id', authMiddleware, async (req, res) => {
  try {
    const messageId = req.params.id;
    const userId = req.user!.uid;

    const message = await prisma.message.findUnique({
      where: { id: messageId }
    });

    if (!message) {
      return res.status(404).json({ error: 'Broadcast not found' });
    }

    if (!message.isGlobal) {
      return res.status(400).json({ error: 'Not a global broadcast message' });
    }

    // Check if user is sender or has admin privileges
    const isSender = message.senderUID === userId;
    
    // TODO: Add admin role check
    // const isAdmin = await checkAdminRole(userId);
    const isAdmin = false; // For now, only sender can delete

    if (!isSender && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to delete this broadcast' });
    }

    await prisma.message.delete({
      where: { id: messageId }
    });

    res.json({ message: 'Broadcast deleted successfully' });
  } catch (error) {
    console.error('Error deleting broadcast:', error);
    res.status(500).json({ error: 'Failed to delete broadcast' });
  }
});

export default router;
