import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatNumber, colors } from '../utils/helpers';

const { width, height } = Dimensions.get('window');

const REELS_DATA = [
    {
        id: 'reel_001',
        userId: 'user_001',
        userName: 'Rabbi Abraham Cohen',
        userImage: 'https://i.pravatar.cc/150?img=12',
        mediaUrl: 'https://picsum.photos/1080/1920',
        caption: 'Daily wisdom: Finding peace in uncertain times 🙏',
        likes: 1234,
        comments: 89,
        isFollowing: false,
    },
    {
        id: 'reel_002',
        userId: 'user_004',
        userName: 'Pastor Michael',
        userImage: 'https://i.pravatar.cc/150?img=68',
        mediaUrl: 'https://picsum.photos/1080/1921',
        caption: 'Sunday sermon highlights - Join us this week! 🕊️',
        likes: 2156,
        comments: 145,
        isFollowing: true,
    },
    {
        id: 'reel_003',
        userId: 'user_002',
        userName: 'Sarah Johnson',
        userImage: 'https://i.pravatar.cc/150?img=45',
        mediaUrl: 'https://picsum.photos/1080/1922',
        caption: 'Community service day - spreading love ❤️',
        likes: 876,
        comments: 54,
        isFollowing: false,
    },
];

const ReelsScreen = () => {
    const [reels, setReels] = useState(REELS_DATA);
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    const handleLike = (reelId) => {
        setReels((prevReels) =>
            prevReels.map((reel) =>
                reel.id === reelId
                    ? { ...reel, likes: reel.likes + 1 }
                    : reel
            )
        );
    };

    const handleFollow = (reelId) => {
        setReels((prevReels) =>
            prevReels.map((reel) =>
                reel.id === reelId
                    ? { ...reel, isFollowing: !reel.isFollowing }
                    : reel
            )
        );
    };

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    const renderReel = ({ item }) => (
        <View style={styles.reelContainer}>
            {/* Media Background */}
            <Image
                source={{ uri: item.mediaUrl }}
                style={styles.media}
                resizeMode="cover"
            />

            {/* Gradient Overlay */}
            <View style={styles.gradientOverlay} />

            {/* Right Side Actions */}
            <View style={styles.rightActions}>
                <View style={styles.actionItem}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleLike(item.id)}
                    >
                        <Ionicons name="heart" size={32} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.actionText}>{formatNumber(item.likes)}</Text>
                </View>

                <View style={styles.actionItem}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="chatbubble" size={28} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.actionText}>{formatNumber(item.comments)}</Text>
                </View>

                <View style={styles.actionItem}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="arrow-redo" size={28} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.actionText}>Share</Text>
                </View>

                <View style={styles.actionItem}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="ellipsis-vertical" size={28} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Bottom Info */}
            <View style={styles.bottomInfo}>
                <View style={styles.userInfo}>
                    <Image source={{ uri: item.userImage }} style={styles.userAvatar} />
                    <Text style={styles.userName}>{item.userName}</Text>
                    {!item.isFollowing && (
                        <TouchableOpacity
                            style={styles.followButton}
                            onPress={() => handleFollow(item.id)}
                        >
                            <Text style={styles.followButtonText}>Follow</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <Text style={styles.caption}>{item.caption}</Text>
            </View>

            {/* Play Button Overlay */}
            <View style={styles.playButtonContainer}>
                <TouchableOpacity style={styles.playButton}>
                    <Ionicons name="play" size={40} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={reels}
                renderItem={renderReel}
                keyExtractor={(item) => item.id}
                pagingEnabled
                showsVerticalScrollIndicator={false}
                snapToInterval={height}
                snapToAlignment="start"
                decelerationRate="fast"
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
            />

            {/* Top Header */}
            <View style={styles.topHeader}>
                <Text style={styles.headerTitle}>Reels</Text>
                <TouchableOpacity style={styles.cameraButton}>
                    <Ionicons name="camera-outline" size={28} color="#fff" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    reelContainer: {
        width,
        height,
        position: 'relative',
    },
    media: {
        width: '100%',
        height: '100%',
    },
    gradientOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 300,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    topHeader: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
    },
    cameraButton: {
        padding: 8,
    },
    rightActions: {
        position: 'absolute',
        right: 16,
        bottom: 120,
    },
    actionItem: {
        alignItems: 'center',
        marginBottom: 24,
    },
    actionButton: {
        marginBottom: 4,
    },
    actionText: {
        fontSize: 12,
        color: '#fff',
        fontWeight: '600',
    },
    bottomInfo: {
        position: 'absolute',
        bottom: 40,
        left: 16,
        right: 80,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    userAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
        borderWidth: 2,
        borderColor: '#fff',
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        flex: 1,
    },
    followButton: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#fff',
    },
    followButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    caption: {
        fontSize: 14,
        color: '#fff',
        lineHeight: 20,
    },
    playButtonContainer: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: -40,
        marginLeft: -40,
    },
    playButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.5)',
    },
});

export default ReelsScreen;
