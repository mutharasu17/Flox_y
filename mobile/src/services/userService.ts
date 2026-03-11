import { db } from './firebase/config';
import { collection, getDocs, query, where, orderBy, limit, DocumentData } from 'firebase/firestore';

export interface User {
  uid: string;
  displayName: string;
  username: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: string;
  lastSeen?: string;
  status: 'online' | 'away' | 'offline';
}

// Helper function to determine user status
const getUserStatus = (lastSeen?: Date): 'online' | 'away' | 'offline' => {
  if (!lastSeen) {
    return 'offline';
  }
  
  const now = new Date();
  const diffMs = now.getTime() - lastSeen.getTime();
  const diffMins = diffMs / (1000 * 60);
  
  if (diffMins < 5) {
    return 'online';
  } else if (diffMins < 30) {
    return 'away';
  } else {
    return 'offline';
  }
};

export const userService = {
  // Get all users from Firebase/Firestore
  async getAllUsers(): Promise<User[]> {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const users: User[] = [];
      querySnapshot.forEach((doc) => {
        const userData = doc.data() as DocumentData;
        users.push({
          uid: doc.id,
          displayName: userData.displayName || 'Anonymous',
          username: userData.username || `user_${doc.id.slice(0, 8)}`,
          email: userData.email || '',
          avatarUrl: userData.avatarUrl || null,
          bio: userData.bio || '',
          isVerified: userData.isVerified || false,
          createdAt: userData.createdAt?.toDate()?.toISOString() || new Date().toISOString(),
          lastSeen: userData.lastSeen?.toDate()?.toISOString(),
          status: getUserStatus(userData.lastSeen?.toDate())
        });
      });
      
      return users;
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  },

  // Get users by search query
  async searchUsers(query: string): Promise<User[]> {
    try {
      // For now, get all users and filter client-side
      // Firestore doesn't support case-insensitive search easily
      const allUsers = await this.getAllUsers();
      return allUsers.filter(user => 
        user.displayName.toLowerCase().includes(query.toLowerCase()) ||
        user.username.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching users:', error);
      return [];
    }
  },

  // Get online users
  async getOnlineUsers(): Promise<User[]> {
    try {
      const usersRef = collection(db, 'users');
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      const q = query(
        usersRef,
        where('lastSeen', '>=', fiveMinutesAgo),
        orderBy('lastSeen', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      const users: User[] = [];
      querySnapshot.forEach((doc) => {
        const userData = doc.data() as DocumentData;
        users.push({
          uid: doc.id,
          displayName: userData.displayName || 'Anonymous',
          username: userData.username || `user_${doc.id.slice(0, 8)}`,
          email: userData.email || '',
          avatarUrl: userData.avatarUrl || null,
          bio: userData.bio || '',
          isVerified: userData.isVerified || false,
          createdAt: userData.createdAt?.toDate()?.toISOString() || new Date().toISOString(),
          lastSeen: userData.lastSeen?.toDate()?.toISOString(),
          status: 'online'
        });
      });
      
      return users;
    } catch (error) {
      console.error('Error fetching online users:', error);
      return [];
    }
  },

  // Get user by UID
  async getUserByUid(uid: string): Promise<User | null> {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('__name__', '==', uid));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        return null;
      }
      
      const doc = querySnapshot.docs[0];
      const userData = doc.data() as DocumentData;
      
      return {
        uid: doc.id,
        displayName: userData.displayName || 'Anonymous',
        username: userData.username || `user_${doc.id.slice(0, 8)}`,
        email: userData.email || '',
        avatarUrl: userData.avatarUrl || null,
        bio: userData.bio || '',
        isVerified: userData.isVerified || false,
        createdAt: userData.createdAt?.toDate()?.toISOString() || new Date().toISOString(),
        lastSeen: userData.lastSeen?.toDate()?.toISOString(),
        status: getUserStatus(userData.lastSeen?.toDate())
      };
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  }
};

export default userService;
