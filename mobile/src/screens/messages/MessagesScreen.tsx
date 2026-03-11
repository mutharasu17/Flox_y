import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../../theme/theme';
import { subscribeToConversations, Conversation, getOrCreateConversation } from '../../services/chat/chatService';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import CommunityScreen from '../community/CommunityScreen';
import userService from '../../services/userService';

export default function MessagesScreen() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [showSearch, setShowSearch] = useState(false);
    const [activeTab, setActiveTab] = useState<'messages' | 'community' | 'discover'>('messages');
    const [allUsers, setAllUsers] = useState<any[]>([]);
    const navigation = useNavigation<any>();
    const currentUser = useAuthStore(state => state.user) || { uid: 'test-user-id' };

    useEffect(() => {
        if (currentUser?.uid) {
            const unsubscribe = subscribeToConversations(currentUser.uid, (convs) => {
                setConversations(convs);
            });
            return () => unsubscribe();
        } else {
            // Add mock conversations for testing when no user is logged in
            const mockConversations: Conversation[] = [
                {
                    id: '1',
                    participants: ['test-user-id', 'user1'],
                    participantsKey: 'test-user-id_user1',
                    participantInfo: {
                        'user1': {
                            name: 'John Doe',
                            avatar: 'https://picsum.photos/seed/john/50/50'
                        }
                    },
                    lastMessage: {
                        text: 'Hey! How are you doing?',
                        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
                        senderId: 'user1'
                    },
                    unreadCount: { 'test-user-id': 2 }
                },
                {
                    id: '2',
                    participants: ['test-user-id', 'user2'],
                    participantsKey: 'test-user-id_user2',
                    participantInfo: {
                        'user2': {
                            name: 'Jane Smith',
                            avatar: 'https://picsum.photos/seed/jane/50/50'
                        }
                    },
                    lastMessage: {
                        text: 'Thanks for the help!',
                        createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
                        senderId: 'user2'
                    },
                    unreadCount: { 'test-user-id': 0 }
                },
                {
                    id: '3',
                    participants: ['test-user-id', 'user3'],
                    participantsKey: 'test-user-id_user3',
                    participantInfo: {
                        'user3': {
                            name: 'Mike Johnson',
                            avatar: null
                        }
                    },
                    lastMessage: {
                        text: 'See you tomorrow!',
                        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
                        senderId: 'test-user-id'
                    },
                    unreadCount: { 'test-user-id': 0 }
                }
            ];
            setConversations(mockConversations);
        }
    }, [currentUser]);

    useEffect(() => {
        // Load real users from database
        const fetchUsers = async () => {
            try {
                const users = await userService.getAllUsers();
                // Filter out current user
                const filteredUsers = users.filter(user => user.uid !== currentUser.uid);
                setAllUsers(filteredUsers);
            } catch (error) {
                console.error('Error fetching users:', error);
                // Fallback to mock data if real fetch fails
                const mockUsers = [
                    { uid: 'user1', displayName: 'John Doe', username: 'johndoe', avatarUrl: 'https://picsum.photos/seed/john/50/50', status: 'online' },
                    { uid: 'user2', displayName: 'Jane Smith', username: 'janesmith', avatarUrl: 'https://picsum.photos/seed/jane/50/50', status: 'online' },
                    { uid: 'user3', displayName: 'Mike Johnson', username: 'mikej', avatarUrl: null, status: 'offline' },
                    { uid: 'user4', displayName: 'Sarah Williams', username: 'sarahw', avatarUrl: 'https://picsum.photos/seed/sarah/50/50', status: 'online' },
                    { uid: 'user5', displayName: 'Tom Brown', username: 'tomb', avatarUrl: 'https://picsum.photos/seed/tom/50/50', status: 'away' },
                ];
                setAllUsers(mockUsers);
            }
        };

        fetchUsers();
    }, [currentUser]);

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.trim().length > 0) {
            try {
                // Search real users from database
                const results = await userService.searchUsers(query);
                // Filter out current user
                const filteredResults = results.filter(user => user.uid !== currentUser.uid);
                setSearchResults(filteredResults);
            } catch (error) {
                console.error('Error searching users:', error);
                // Fallback to mock data if search fails
                const mockResults = [
                    { uid: 'user1', displayName: 'John Doe', username: 'johndoe', avatarUrl: null },
                    { uid: 'user2', displayName: 'Jane Smith', username: 'janesmith', avatarUrl: null },
                ].filter(user => 
                    user.displayName.toLowerCase().includes(query.toLowerCase()) ||
                    user.username.toLowerCase().includes(query.toLowerCase())
                );
                setSearchResults(mockResults);
            }
            setShowSearch(true);
        } else {
            setSearchResults([]);
            setShowSearch(false);
        }
    };

    const startNewConversation = async (user: any) => {
        try {
            const conversation = await getOrCreateConversation(
                currentUser.uid, 
                user.uid, 
                user.displayName || user.username,
                currentUser.displayName || currentUser.username || 'Anonymous'
            );
            navigation.navigate('ChatScreen', { 
                conversationId: conversation, 
                recipientName: user.displayName || user.username 
            });
            setShowSearch(false);
            setSearchQuery('');
        } catch (error) {
            Alert.alert('Error', 'Could not start conversation');
        }
    };

    const getRecipientName = (conv: Conversation) => {
        const otherId = conv.participants.find(p => p !== currentUser.uid);
        return conv.participantInfo[otherId!]?.name || 'Unknown User';
    };

    const renderConversationItem = ({ item }: { item: Conversation }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('ChatScreen', { conversationId: item.id, recipientName: getRecipientName(item) })}
        >
            <View style={styles.avatar}>
                {item.participantInfo[item.participants.find(p => p !== currentUser.uid)!]?.avatar ? (
                    <Image source={{ uri: item.participantInfo[item.participants.find(p => p !== currentUser.uid)!]?.avatar }} style={styles.avatarImage} />
                ) : (
                    <Ionicons name="person" size={24} color={Colors.white} />
                )}
            </View>
            <View style={styles.content}>
                <Text style={styles.name}>{getRecipientName(item)}</Text>
                <Text style={styles.lastMessage} numberOfLines={1}>
                    {item.lastMessage?.text || 'No messages yet'}
                </Text>
            </View>
            <View style={styles.meta}>
                <Text style={styles.time}>
                    {item.lastMessage?.createdAt ? new Date(item.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </Text>
                {item.unreadCount && item.unreadCount[currentUser.uid] > 0 && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.unreadCount[currentUser.uid]}</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    const renderDiscoverUser = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.discoverUserItem}
            onPress={() => startNewConversation(item)}
        >
            <View style={styles.discoverAvatar}>
                {item.avatarUrl ? (
                    <Image source={{ uri: item.avatarUrl }} style={styles.discoverAvatarImage} />
                ) : (
                    <Ionicons name="person" size={24} color={Colors.white} />
                )}
                <View style={[
                    styles.statusIndicator, 
                    item.status === 'online' && styles.onlineStatus,
                    item.status === 'away' && styles.awayStatus
                ]} />
            </View>
            <View style={styles.discoverUserInfo}>
                <Text style={styles.discoverName}>{item.displayName}</Text>
                <Text style={styles.discoverUsername}>@{item.username}</Text>
                <Text style={[styles.discoverStatus, 
                    item.status === 'online' && styles.onlineText,
                    item.status === 'away' && styles.awayText
                ]}>
                    {item.status === 'online' ? '🟢 Online' : item.status === 'away' ? '🟡 Away' : '⚫ Offline'}
                </Text>
            </View>
            <TouchableOpacity style={styles.messageButton}>
                <Ionicons name="mail" size={20} color={Colors.primary} />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <TouchableOpacity onPress={() => setShowSearch(!showSearch)}>
                    <Ionicons name="search" size={24} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Tab Switcher */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'messages' && styles.activeTab]}
                    onPress={() => setActiveTab('messages')}
                >
                    <Text style={[styles.tabText, activeTab === 'messages' && styles.activeTabText]}>
                        <Ionicons name="mail" size={16} /> Direct
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'discover' && styles.activeTab]}
                    onPress={() => setActiveTab('discover')}
                >
                    <Text style={[styles.tabText, activeTab === 'discover' && styles.activeTabText]}>
                        <Ionicons name="people" size={16} /> Discover
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'community' && styles.activeTab]}
                    onPress={() => setActiveTab('community')}
                >
                    <Text style={[styles.tabText, activeTab === 'community' && styles.activeTabText]}>
                        <Ionicons name="globe" size={16} /> Community
                    </Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'messages' ? (
                <>
                    {showSearch && (
                        <View style={styles.searchContainer}>
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search users..."
                                value={searchQuery}
                                onChangeText={handleSearch}
                                autoFocus
                            />
                            {searchQuery.length > 0 && (
                                <TouchableOpacity onPress={() => { setSearchQuery(''); setShowSearch(false); }}>
                                    <Ionicons name="close" size={20} color={Colors.textLight} />
                                </TouchableOpacity>
                            )}
                        </View>
                    )}

                    {showSearch && searchResults.length > 0 ? (
                        <FlatList
                            data={searchResults}
                            keyExtractor={item => item.uid}
                            renderItem={renderDiscoverUser}
                            style={styles.searchResults}
                        />
                    ) : (
                        <FlatList
                            data={conversations}
                            keyExtractor={item => item.id}
                            renderItem={renderConversationItem}
                            ListEmptyComponent={<Text style={styles.empty}>No conversations yet. Start a new conversation!</Text>}
                        />
                    )}
                </>
            ) : activeTab === 'discover' ? (
                <FlatList
                    data={allUsers}
                    keyExtractor={item => item.uid}
                    renderItem={renderDiscoverUser}
                    style={styles.discoverList}
                    ListEmptyComponent={<Text style={styles.empty}>No users found</Text>}
                />
            ) : (
                <CommunityScreen />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, padding: Spacing.m },
    header: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: Spacing.m 
    },
    headerTitle: { fontSize: 24, fontWeight: 'bold' },
    item: { flexDirection: 'row', alignItems: 'center', padding: Spacing.m, borderBottomWidth: 1, borderBottomColor: Colors.border },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.m },
    avatarImage: { width: 50, height: 50, borderRadius: 25 },
    content: { flex: 1 },
    name: { fontWeight: 'bold', fontSize: 16 },
    lastMessage: { color: Colors.textLight },
    meta: { alignItems: 'flex-end' },
    time: { color: Colors.textLight, fontSize: 12 },
    badge: { backgroundColor: Colors.error, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
    badgeText: { color: Colors.white, fontSize: 12 },
    empty: { textAlign: 'center', marginTop: 20, color: Colors.textLight },
    searchContainer: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: Colors.background, 
        borderRadius: 8, 
        paddingHorizontal: Spacing.m, 
        marginBottom: Spacing.m 
    },
    searchInput: { flex: 1, paddingVertical: Spacing.s, fontSize: 16 },
    searchResults: { flex: 1 },
    searchItem: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        padding: Spacing.m, 
        borderBottomWidth: 1, 
        borderBottomColor: Colors.border 
    },
    username: { color: Colors.textLight, fontSize: 14 },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: Colors.background,
        borderRadius: 8,
        padding: 4,
        marginBottom: Spacing.m,
    },
    tab: {
        flex: 1,
        paddingVertical: Spacing.s,
        paddingHorizontal: Spacing.m,
        borderRadius: 6,
        alignItems: 'center',
    },
    activeTab: {
        backgroundColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.textLight,
    },
    activeTabText: {
        color: Colors.white,
    },
    discoverUserItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        backgroundColor: Colors.white,
    },
    discoverAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.m,
        position: 'relative',
    },
    discoverAvatarImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    statusIndicator: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: Colors.white,
    },
    onlineStatus: {
        backgroundColor: '#4CAF50',
    },
    awayStatus: {
        backgroundColor: '#FF9800',
    },
    discoverUserInfo: {
        flex: 1,
    },
    discoverName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: Colors.text,
    },
    discoverUsername: {
        color: Colors.textLight,
        fontSize: 14,
        marginTop: 2,
    },
    discoverStatus: {
        fontSize: 12,
        marginTop: 4,
        fontWeight: '500',
    },
    onlineText: {
        color: '#4CAF50',
    },
    awayText: {
        color: '#FF9800',
    },
    messageButton: {
        backgroundColor: Colors.background,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    discoverList: {
        flex: 1,
    },
});
