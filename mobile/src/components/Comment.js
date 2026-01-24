import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatTimestamp, colors } from '../utils/helpers';

const Comment = ({ comment, onReply }) => {
    const { getUserById } = useApp();
    const author = getUserById(comment.userId);

    return (
        <View style={styles.container}>
            <Image source={{ uri: author?.profileImage }} style={styles.avatar} />
            <View style={styles.content}>
                <View style={styles.bubble}>
                    <Text style={styles.authorName}>{author?.displayName}</Text>
                    <Text style={styles.commentText}>{comment.content}</Text>
                </View>

                <View style={styles.actions}>
                    <Text style={styles.timestamp}>
                        {formatTimestamp(comment.timestamp)}
                    </Text>
                    <TouchableOpacity onPress={onReply}>
                        <Text style={styles.replyButton}>Reply</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.likeButton}>
                        <Ionicons name="heart-outline" size={16} color={colors.textSecondary} />
                        {comment.likes > 0 && (
                            <Text style={styles.likeCount}>{comment.likes}</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Replies */}
                {comment.replies && comment.replies.length > 0 && (
                    <View style={styles.repliesContainer}>
                        {comment.replies.map((reply) => {
                            const replyAuthor = getUserById(reply.userId);
                            return (
                                <View key={reply.id} style={styles.reply}>
                                    <Image
                                        source={{ uri: replyAuthor?.profileImage }}
                                        style={styles.replyAvatar}
                                    />
                                    <View style={styles.replyContent}>
                                        <View style={styles.replyBubble}>
                                            <Text style={styles.replyAuthorName}>
                                                {replyAuthor?.displayName}
                                            </Text>
                                            <Text style={styles.replyText}>{reply.content}</Text>
                                        </View>
                                        <Text style={styles.replyTimestamp}>
                                            {formatTimestamp(reply.timestamp)}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    bubble: {
        backgroundColor: colors.background,
        borderRadius: 18,
        padding: 12,
        marginBottom: 6,
    },
    authorName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 4,
    },
    commentText: {
        fontSize: 14,
        lineHeight: 20,
        color: colors.text,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    timestamp: {
        fontSize: 12,
        color: colors.textSecondary,
        marginRight: 16,
    },
    replyButton: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
        marginRight: 16,
    },
    likeButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    likeCount: {
        fontSize: 12,
        color: colors.textSecondary,
        marginLeft: 4,
    },
    repliesContainer: {
        marginTop: 8,
    },
    reply: {
        flexDirection: 'row',
        marginTop: 8,
    },
    replyAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 8,
    },
    replyContent: {
        flex: 1,
    },
    replyBubble: {
        backgroundColor: '#E8EAF0',
        borderRadius: 16,
        padding: 10,
        marginBottom: 4,
    },
    replyAuthorName: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 2,
    },
    replyText: {
        fontSize: 13,
        lineHeight: 18,
        color: colors.text,
    },
    replyTimestamp: {
        fontSize: 11,
        color: colors.textSecondary,
        paddingHorizontal: 10,
    },
});

export default Comment;
