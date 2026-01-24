import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatTimestamp, formatNumber, colors } from '../utils/helpers';

const { width } = Dimensions.get('window');

const PostCard = ({ post, onPress }) => {
    const { getUserById, likePost } = useApp();
    const author = getUserById(post.userId);
    const isLiked = post.likedBy?.includes(post.userId);

    const handleLike = () => {
        likePost(post.id);
    };

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.95}
        >
            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={{ uri: author?.profileImage }}
                    style={styles.avatar}
                />
                <View style={styles.headerText}>
                    <Text style={styles.authorName}>{author?.displayName}</Text>
                    <Text style={styles.timestamp}>
                        {formatTimestamp(post.timestamp)}
                    </Text>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-horizontal" size={24} color={colors.textSecondary} />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <Text style={styles.content}>{post.content}</Text>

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

            {/* Action Buttons */}
            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleLike}
                >
                    <Ionicons
                        name={isLiked ? 'heart' : 'heart-outline'}
                        size={24}
                        color={isLiked ? colors.like : colors.textSecondary}
                    />
                    <Text style={[styles.actionText, isLiked && styles.likedText]}>
                        {formatNumber(post.likes)}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="chatbubble-outline" size={22} color={colors.textSecondary} />
                    <Text style={styles.actionText}>{formatNumber(post.comments)}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="arrow-redo-outline" size={24} color={colors.textSecondary} />
                    <Text style={styles.actionText}>{formatNumber(post.shares)}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="bookmark-outline" size={22} color={colors.textSecondary} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.cardBackground,
        marginBottom: 8,
        paddingVertical: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
    },
    headerText: {
        flex: 1,
    },
    authorName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 2,
    },
    timestamp: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    moreButton: {
        padding: 4,
    },
    content: {
        fontSize: 15,
        lineHeight: 22,
        color: colors.text,
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    mediaContainer: {
        position: 'relative',
        width: width,
        height: 240,
        backgroundColor: '#000',
    },
    media: {
        width: width,
        height: 240,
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
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop: 12,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    actionText: {
        fontSize: 14,
        color: colors.textSecondary,
        marginLeft: 6,
        fontWeight: '500',
    },
    likedText: {
        color: colors.like,
    },
});

export default PostCard;
