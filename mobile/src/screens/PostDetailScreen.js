import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Comment from '../components/Comment';
import { formatTimestamp, formatNumber, colors } from '../utils/helpers';

const PostDetailScreen = ({ route, navigation }) => {
    const { post } = route.params;
    const { getUserById, allComments, addComment, likePost } = useApp();
    const [commentText, setCommentText] = useState('');
    const [showComments, setShowComments] = useState(true);

    const author = getUserById(post.userId);
    const postComments = allComments.filter((c) => c.postId === post.id);
    const isLiked = post.likedBy?.includes(post.userId);

    const handleAddComment = () => {
        if (commentText.trim()) {
            addComment(post.id, commentText);
            setCommentText('');
        }
    };

    const handleLike = () => {
        likePost(post.id);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Post</Text>
                    <View style={styles.placeholder} />
                </View>

                <ScrollView style={styles.scrollView}>
                    {/* Post Content */}
                    <View style={styles.postContainer}>
                        <View style={styles.postHeader}>
                            <Image
                                source={{ uri: author?.profileImage }}
                                style={styles.avatar}
                            />
                            <View style={styles.authorInfo}>
                                <Text style={styles.authorName}>{author?.displayName}</Text>
                                <Text style={styles.authorRole}>{author?.role}</Text>
                            </View>
                        </View>

                        <Text style={styles.postContent}>{post.content}</Text>

                        {/* Media */}
                        {post.isVideo && post.thumbnail && (
                            <View style={styles.mediaContainer}>
                                <Image
                                    source={{ uri: post.thumbnail }}
                                    style={styles.media}
                                    resizeMode="cover"
                                />
                                <View style={styles.playButton}>
                                    <Ionicons name="play" size={40} color="#fff" />
                                </View>
                            </View>
                        )}

                        {post.images && post.images.length > 0 && (
                            <Image
                                source={{ uri: post.images[0] }}
                                style={styles.media}
                                resizeMode="cover"
                            />
                        )}

                        <Text style={styles.timestamp}>
                            {formatTimestamp(post.timestamp)}
                        </Text>

                        {/* Engagement Stats */}
                        <View style={styles.stats}>
                            <Text style={styles.statText}>
                                {formatNumber(post.likes)} likes
                            </Text>
                            <Text style={styles.statText}>
                                {formatNumber(post.comments)} comments
                            </Text>
                            <Text style={styles.statText}>
                                {formatNumber(post.shares)} shares
                            </Text>
                        </View>

                        {/* Action Buttons */}
                        <View style={styles.actions}>
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={handleLike}
                            >
                                <Ionicons
                                    name={isLiked ? 'heart' : 'heart-outline'}
                                    size={26}
                                    color={isLiked ? colors.like : colors.textSecondary}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => setShowComments(!showComments)}
                            >
                                <Ionicons
                                    name="chatbubble-outline"
                                    size={24}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons
                                    name="arrow-redo-outline"
                                    size={26}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons
                                    name="bookmark-outline"
                                    size={24}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Comments Section */}
                    {showComments && (
                        <View style={styles.commentsSection}>
                            <Text style={styles.commentsTitle}>
                                Comments ({postComments.length})
                            </Text>
                            {postComments.map((comment) => (
                                <Comment
                                    key={comment.id}
                                    comment={comment}
                                    onReply={() => { }}
                                />
                            ))}
                        </View>
                    )}
                </ScrollView>

                {/* Comment Input */}
                <View style={styles.commentInputContainer}>
                    <TextInput
                        style={styles.commentInput}
                        placeholder="Add a comment..."
                        placeholderTextColor={colors.textSecondary}
                        value={commentText}
                        onChangeText={setCommentText}
                        multiline
                    />
                    <TouchableOpacity
                        style={[
                            styles.sendButton,
                            !commentText.trim() && styles.sendButtonDisabled,
                        ]}
                        onPress={handleAddComment}
                        disabled={!commentText.trim()}
                    >
                        <Ionicons
                            name="send"
                            size={20}
                            color={commentText.trim() ? colors.primary : colors.textSecondary}
                        />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    placeholder: {
        width: 32,
    },
    scrollView: {
        flex: 1,
    },
    postContainer: {
        backgroundColor: colors.cardBackground,
        padding: 16,
        marginBottom: 8,
    },
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 12,
    },
    authorInfo: {
        flex: 1,
    },
    authorName: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 2,
    },
    authorRole: {
        fontSize: 14,
        color: colors.textSecondary,
        textTransform: 'capitalize',
    },
    postContent: {
        fontSize: 16,
        lineHeight: 24,
        color: colors.text,
        marginBottom: 16,
    },
    mediaContainer: {
        position: 'relative',
        width: '100%',
        height: 240,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
    },
    media: {
        width: '100%',
        height: 240,
        borderRadius: 12,
        marginBottom: 16,
    },
    playButton: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: -40,
        marginLeft: -40,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    timestamp: {
        fontSize: 13,
        color: colors.textSecondary,
        marginBottom: 12,
    },
    stats: {
        flexDirection: 'row',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
        marginBottom: 12,
    },
    statText: {
        fontSize: 14,
        color: colors.text,
        fontWeight: '500',
        marginRight: 20,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 8,
    },
    actionButton: {
        padding: 8,
    },
    commentsSection: {
        backgroundColor: colors.cardBackground,
        paddingTop: 16,
    },
    commentsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    commentInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.cardBackground,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    commentInput: {
        flex: 1,
        backgroundColor: colors.background,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
        color: colors.text,
        maxHeight: 100,
    },
    sendButton: {
        marginLeft: 12,
        padding: 8,
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
});

export default PostDetailScreen;
