import {
    collection,
    query,
    where,
    orderBy,
    addDoc,
    getDocs,
    onSnapshot,
    serverTimestamp,
    updateDoc,
    doc,
    setDoc,
    Timestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';

export interface Message {
    _id: string;
    text: string;
    createdAt: Date | any;
    user: {
        _id: string;
        name?: string;
    };
    image?: string;
}

export interface Conversation {
    id: string;
    participants: string[];
    participantsKey: string;
    participantInfo: { [key: string]: { name: string; avatar?: string } };
    lastMessage?: {
        text: string;
        createdAt: any;
        senderId: string;
    };
    unreadCount: { [key: string]: number };
}

export const getOrCreateConversation = async (currentUserId: string, otherUserId: string, otherUserName: string, currentUserName: string) => {
    // Sort participants to ensure unique key
    const participants = [currentUserId, otherUserId].sort();
    const participantsKey = participants.join('_');

    const q = query(
        collection(db, 'conversations'),
        where('participantsKey', '==', participantsKey)
    );

    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        return querySnapshot.docs[0].id; // Return existing conversation ID
    }

    // Create new conversation
    const newRef = doc(collection(db, 'conversations'));
    await setDoc(newRef, {
        participants,
        participantsKey,
        participantInfo: {
            [currentUserId]: { name: currentUserName },
            [otherUserId]: { name: otherUserName },
        },
        unreadCount: { [currentUserId]: 0, [otherUserId]: 0 },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });

    return newRef.id;
};

export const subscribeToConversations = (userId: string, onUpdate: (convs: Conversation[]) => void) => {
    const q = query(
        collection(db, 'conversations'),
        where('participants', 'array-contains', userId),
        orderBy('updatedAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
        const convs = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Conversation));
        onUpdate(convs);
    });
};

export const subscribeToMessages = (conversationId: string, onUpdate: (msgs: Message[]) => void) => {
    const q = query(
        collection(db, `conversations/${conversationId}/messages`),
        orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
        const msgs = snapshot.docs.map(d => {
            const data = d.data();
            return {
                _id: d.id,
                text: data.text,
                createdAt: data.createdAt ? data.createdAt.toDate() : new Date(),
                user: { _id: data.senderId, name: data.senderName },
                image: data.image
            } as Message;
        });
        onUpdate(msgs);
    });
};

export const sendMessage = async (conversationId: string, senderId: string, text: string, senderName: string) => {
    const messagesRef = collection(db, `conversations/${conversationId}/messages`);

    await addDoc(messagesRef, {
        text,
        senderId,
        senderName,
        createdAt: serverTimestamp(),
    });

    // Update conversation last message
    const conversationRef = doc(db, 'conversations', conversationId);
    await updateDoc(conversationRef, {
        lastMessage: {
            text,
            senderId,
            createdAt: serverTimestamp(),
        },
        updatedAt: serverTimestamp(),
    });
};

export const markConversationRead = async (conversationId: string, userId: string) => {
    // Logic to reset unread count for specific user
    // This requires robust backend logic or complex map updates. 
    // Simplified placeholder:
    // await updateDoc(doc(db, 'conversations', conversationId), {
    //   [`unreadCount.${userId}`]: 0
    // });
};
