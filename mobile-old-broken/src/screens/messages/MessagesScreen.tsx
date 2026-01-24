import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../../theme/theme';
import { subscribeToConversations, Conversation } from '../../services/chat/chatService';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';

export default function MessagesScreen() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const navigation = useNavigation<any>();
    // Mock current user ID if not logged in for UI scaffold
    const currentUser = useAuthStore(state => state.user) || { uid: 'test-user-id' };

    useEffect(() => {
        if (currentUser?.uid) {
            const unsubscribe = subscribeToConversations(currentUser.uid, (convs) => {
                setConversations(convs);
            });
            return () => unsubscribe();
        }
    }, [currentUser]);

    const getRecipientName = (conv: Conversation) => {
        const otherId = conv.participants.find(p => p !== currentUser.uid);
        return conv.participantInfo[otherId!]?.name || 'Unknown User';
    };

    const renderItem = ({ item }: { item: Conversation }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('ChatScreen', { conversationId: item.id, recipientName: getRecipientName(item) })}
        >
            <View style={styles.avatar}>
                <Ionicons name="person" size={24} color={Colors.white} />
            </View>
            <View style={styles.content}>
                <Text style={styles.name}>{getRecipientName(item)}</Text>
                <Text style={styles.lastMessage} numberOfLines={1}>
                    {item.lastMessage?.text || 'No messages yet'}
                </Text>
            </View>
            {item.unreadCount[currentUser.uid] > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.unreadCount[currentUser.uid]}</Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Messages</Text>
            <FlatList
                data={conversations}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                ListEmptyComponent={<Text style={styles.empty}>No conversations yet.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, padding: Spacing.m },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: Spacing.m },
    item: { flexDirection: 'row', alignItems: 'center', padding: Spacing.m, borderBottomWidth: 1, borderBottomColor: Colors.border },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.m },
    content: { flex: 1 },
    name: { fontWeight: 'bold', fontSize: 16 },
    lastMessage: { color: Colors.textLight },
    badge: { backgroundColor: Colors.error, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
    badgeText: { color: Colors.white, fontSize: 12 },
    empty: { textAlign: 'center', marginTop: 20, color: Colors.textLight },
});
