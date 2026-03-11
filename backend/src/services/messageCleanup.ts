import { PrismaClient } from '@prisma/client';
import cron from 'node-cron';

const prisma = new PrismaClient();

class MessageCleanupService {
  constructor() {
    this.scheduleCleanup();
  }

  private scheduleCleanup() {
    // Run every hour to clean up expired messages
    cron.schedule('0 * * * *', async () => {
      await this.cleanupExpiredMessages();
      console.log('Message cleanup completed');
    });

    // Run daily at 2 AM for comprehensive cleanup
    cron.schedule('0 2 * * *', async () => {
      await this.comprehensiveCleanup();
      console.log('Comprehensive cleanup completed');
    });
  }

  private async cleanupExpiredMessages() {
    try {
      const now = new Date();
      
      // Delete expired messages
      const deletedMessages = await prisma.message.deleteMany({
        where: {
          expiresAt: {
            lt: now
          }
        }
      });

      console.log(`Deleted ${deletedMessages.count} expired messages`);

      // Clean up empty conversations
      await this.cleanupEmptyConversations();
      
    } catch (error) {
      console.error('Error during message cleanup:', error);
    }
  }

  private async cleanupEmptyConversations() {
    try {
      // Find conversations with no messages
      const emptyConversations = await prisma.conversation.findMany({
        where: {
          messages: {
            none: {}
          }
        }
      });

      // Delete empty conversations
      for (const conversation of emptyConversations) {
        await prisma.conversation.delete({
          where: { id: conversation.id }
        });
      }

      console.log(`Deleted ${emptyConversations.length} empty conversations`);
      
    } catch (error) {
      console.error('Error cleaning up empty conversations:', error);
    }
  }

  private async comprehensiveCleanup() {
    try {
      // Delete messages older than 30 days (even if not expired)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const oldMessages = await prisma.message.deleteMany({
        where: {
          createdAt: {
            lt: thirtyDaysAgo
          },
          expiresAt: null // Only delete messages without explicit expiry
        }
      });

      console.log(`Deleted ${oldMessages.count} old messages (>30 days)`);

      // Clean up orphaned conversation participants
      await this.cleanupOrphanedParticipants();
      
    } catch (error) {
      console.error('Error during comprehensive cleanup:', error);
    }
  }

  private async cleanupOrphanedParticipants() {
    try {
      // Find conversation participants for non-existent conversations
      const orphanedParticipants = await prisma.conversationParticipant.findMany({
        where: {
          conversation: {
            none: {}
          }
        }
      });

      // Delete orphaned participants
      for (const participant of orphanedParticipants) {
        await prisma.conversationParticipant.delete({
          where: { id: participant.id }
        });
      }

      console.log(`Deleted ${orphanedParticipants.length} orphaned participants`);
      
    } catch (error) {
      console.error('Error cleaning up orphaned participants:', error);
    }
  }

  // Manual cleanup method for testing
  async manualCleanup() {
    await this.cleanupExpiredMessages();
    await this.comprehensiveCleanup();
  }

  // Set message to expire in 24 hours
  static setExpiryDate(hours: number = 24): Date {
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + hours);
    return expiry;
  }
}

export default MessageCleanupService;
