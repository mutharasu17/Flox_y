import React from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Image,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatTimestamp, colors } from '../utils/helpers';

const MessagesScreen = ({ navigation }) => {
    const { allConversations, getUserById, user } = useApp();

    const renderConversation = ({ item }) => {
        const otherUserId = item.participants.find((id) => id !== user.id);
        const otherUser = getUserById(otherUserId);
        const isUnread = !item.lastMessage.read && item.lastMessage.receiverId === user.id;

        return (
            <TouchableOpacity
                style={styles.conversationItem}
                onPress={() =>
                    navigation.navigate('Chat', {
                        conversationId: item.id,
                        otherUser,
                    })
                }
            >
                <View style={styles.avatarContainer}>
                    <Image
                        source={{ uri: otherUser?.profileImage }}
                        style={styles.avatar}
                    />
                    {isUnread && <View style={styles.unreadBadge} />}
                </View>

                <View style={styles.conversationContent}>
                    <View style={styles.conversationHeader}>
                        <Text style={styles.userName}>{otherUser?.displayName}</Text>
                        <Text style={styles.timestamp}>
                            {formatTimestamp(item.lastMessage.timestamp)}
                        </Text>
                    </View>
                    <Text
                        style={[
                            styles.lastMessage,
                            isUnread && styles.unreadMessage,
                        ]}
                        numberOfLines={1}
                    >
                        {item.lastMessage.content}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <TouchableOpacity style={styles.newMessageButton}>
                    <Ionicons name="create-outline" size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Conversations List */}
            <FlatList
                data={allConversations}
                renderItem={renderConversation}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    newMessageButton: {
        padding: 4,
    },
    conversationItem: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 12,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
    },
    unreadBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: colors.primary,
        borderWidth: 2,
        borderColor: colors.cardBackground,
    },
    conversationContent: {
        flex: 1,
        justifyContent: 'center',
    },
    conversationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    timestamp: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    lastMessage: {
        fontSize: 14,
        color: colors.textSecondary,
        lineHeight: 20,
    },
    unreadMessage: {
        fontWeight: '600',
        color: colors.text,
    },
});

export default MessagesScreen;
