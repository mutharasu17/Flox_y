import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
    Image,
    StatusBar,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    interpolate,
    Extrapolation,
    runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 100;
const COLLAPSED_HEIGHT = 90;
const SCROLL_DISTANCE = HEADER_HEIGHT - COLLAPSED_HEIGHT;
const AVATAR_SIZE = 200;
const AVATAR_RADIUS = AVATAR_SIZE / 2;
const COLLAPSED_AVATAR_SIZE = 40;
const BASE_AVATAR_TOP = 60;
const BASE_AVATAR_LEFT = (width - AVATAR_SIZE) / 2;
const COLLAPSED_AVATAR_LEFT = 64;

// Dummy data for posts with 3,2,3,2 format
const generatePosts = () => {
    const posts = [];
    for (let i = 1; i <= 30; i++) {
        posts.push({
            id: i,
            image: `https://picsum.photos/seed/post${i}/200/200`,
            likes: Math.floor(Math.random() * 1000),
            comments: Math.floor(Math.random() * 100),
            layout: i % 2 === 0 ? 'triple' : 'double', // Alternate between 3 and 2 columns
        });
    }
    return posts;
};

export default function CollapsibleProfileScreen() {
    const [posts] = useState(generatePosts());
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();
    
    const scrollY = useSharedValue(0);
    const isCollapsed = useSharedValue(false);

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    // Header animated styles - keep height fixed
    const headerStyle = useAnimatedStyle(() => {
        const height = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [HEADER_HEIGHT, COLLAPSED_HEIGHT],
            Extrapolation.CLAMP
        );

        return {
            height,
        };
    });

    // Avatar animated styles
    const avatarStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            scrollY.value,
            [0, 140],
            [1, 0.5],
            Extrapolation.CLAMP
        );

        return {
            transform: [{ scale }],
        };
    });

    // Username animated styles
    const usernameStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, 140],
            [1, 0],
            Extrapolation.CLAMP
        );

        const translateY = interpolate(
            scrollY.value,
            [0, 140],
            [0, -200],
            Extrapolation.CLAMP
        );

        return {
            opacity,
            transform: [{ translateY }],
        };
    });

    // Stats animated styles
    const statsStyle = useAnimatedStyle(() => {
        const translateY = interpolate(
            scrollY.value,
            [0, 140],
            [0, -200],
            Extrapolation.CLAMP
        );

        return {
            opacity: 1,
            transform: [{ translateY }],
        };
    });

    // Profile card animated styles
    const profileCardStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            scrollY.value,
            [0, 140],
            [1, 0.35],
            Extrapolation.CLAMP
        );

        const translateY = interpolate(
            scrollY.value,
            [0, 140],
            [0, -120 + insets.top],
            Extrapolation.CLAMP
        );

        const translateX = interpolate(
            scrollY.value,
            [0, 140],
            [0, 10],
            Extrapolation.CLAMP
        );

        const borderRadius = interpolate(
            scrollY.value,
            [0, 140],
            [16, 4],
            Extrapolation.CLAMP
        );

        const widthValue = interpolate(
            scrollY.value,
            [0, 140],
            [width - 40, 120],
            Extrapolation.CLAMP
        );

        const heightValue = interpolate(
            scrollY.value,
            [0, 140],
            [null, 80],
            Extrapolation.CLAMP
        );

        return {
            transform: [{ scale }, { translateY }, { translateX }] as any,
            borderRadius,
            width: widthValue,
            height: heightValue,
        };
    });

    // Collapsed header username (appears in blue tab when scrolled)
    const collapsedUsernameStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [80, 160],
            [0, 1],
            Extrapolation.CLAMP
        );

        return {
            opacity,
        };
    });
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            
            {/* Animated Header */}
            <Animated.View style={[styles.header, headerStyle]}>
                {/* Back Button (always visible) */}
                <TouchableOpacity 
                    style={[styles.backButton, { paddingTop: insets.top + 10 }]}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>

                {/* Collapsed username (appears in blue tab when scrolled) */}
                <Animated.View
                    style={[
                        styles.collapsedUsernameContainer,
                        collapsedUsernameStyle,
                        { paddingTop: insets.top + 10 }
                    ]}
                >
                    <Text style={styles.collapsedUsernameText}>@muthu_17</Text>
                </Animated.View>
            </Animated.View>

            {/* Single Scrollable Page with Profile and Feed */}
            <Animated.ScrollView
                style={styles.scrollView}
                contentContainerStyle={{
                    paddingTop: 120,
                    paddingBottom: 100,
                }}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Section */}
                <View style={styles.section}>
                    {/* Avatar Card - Sophie Bennett Style */}
                    <Animated.View style={[styles.profileCard, profileCardStyle]}>
                        <Animated.View style={[styles.avatarContainer, avatarStyle]}>
                            <Image
                                source={{ uri: 'https://picsum.photos/seed/avatar/150/150' }}
                                style={styles.avatar}
                            />
                            <View style={styles.verifiedBadge}>
                                <Ionicons name="checkmark" size={12} color="#fff" />
                            </View>
                        </Animated.View>
                        
                        <View style={styles.profileInfo}>
                            <View style={styles.nameRow}>
                                <Text style={styles.profileName}>Sophie Bennett</Text>
                                <View style={styles.verifiedBadgeSmall}>
                                    <Ionicons name="checkmark" size={10} color="#fff" />
                                </View>
                            </View>
                            <Text style={styles.profileBio}>Product Designer who focuses on simplicity & usability.</Text>
                            
                            <View style={styles.profileStats}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>312</Text>
                                    <Text style={styles.statLabel}>Followers</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>48</Text>
                                    <Text style={styles.statLabel}>Following</Text>
                                </View>
                                <TouchableOpacity style={styles.followButton}>
                                    <Text style={styles.followButtonText}>Follow +</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Animated.View>
                </View>

                {/* Feed Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Feed</Text>
                    {/* Posts Grid with 3,2,3,2 format */}
                    <View style={styles.postsGrid}>
                        {posts.map((post, index) => {
                            if (post.layout === 'triple') {
                                // 3 column layout
                                return (
                                    <View key={post.id} style={styles.tripleRow}>
                                        <TouchableOpacity style={styles.postItemTriple}>
                                            <Image source={{ uri: post.image }} style={styles.postImage} />
                                            <View style={styles.postOverlay}>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="heart" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{post.likes}</Text>
                                                </View>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="chatbubble" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{post.comments}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={styles.postItemTriple}>
                                            <Image source={{ uri: posts[index + 1]?.image }} style={styles.postImage} />
                                            <View style={styles.postOverlay}>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="heart" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 1]?.likes || 0}</Text>
                                                </View>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="chatbubble" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 1]?.comments || 0}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={styles.postItemTriple}>
                                            <Image source={{ uri: posts[index + 2]?.image }} style={styles.postImage} />
                                            <View style={styles.postOverlay}>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="heart" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 2]?.likes || 0}</Text>
                                                </View>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="chatbubble" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 2]?.comments || 0}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                );
                            } else {
                                // 2 column layout
                                return (
                                    <View key={post.id} style={styles.doubleRow}>
                                        <TouchableOpacity style={styles.postItemDouble}>
                                            <Image source={{ uri: post.image }} style={styles.postImage} />
                                            <View style={styles.postOverlay}>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="heart" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{post.likes}</Text>
                                                </View>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="chatbubble" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{post.comments}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={styles.postItemDouble}>
                                            <Image source={{ uri: posts[index + 1]?.image }} style={styles.postImage} />
                                            <View style={styles.postOverlay}>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="heart" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 1]?.likes || 0}</Text>
                                                </View>
                                                <View style={styles.postStats}>
                                                    <Ionicons name="chatbubble" size={12} color="#fff" />
                                                    <Text style={styles.postStatText}>{posts[index + 1]?.comments || 0}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                );
                            }
                        })}
                    </View>
                </View>
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: 'rgba(10, 25, 47, 0.85)',
        zIndex: 100,
        justifyContent: 'flex-start',
        alignItems: 'center',
        overflow: 'hidden',
    },
    backButton: {
        position: 'absolute',
        left: 20,
        zIndex: 1001,
    },
    collapsedHeaderRow: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 1001,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    collapsedUsernameContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 1003,
        alignItems: 'center',
        justifyContent: 'center',
    },
    collapsedUsernameText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    collapsedAvatarImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: '#fff',
        marginRight: 6,
    },
    avatarContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        zIndex: 1002,
        position: 'relative',
    },
    avatar: {
        width: width - 40,
        height: width - 40,
        borderRadius: 16,
        borderWidth: 3,
        borderColor: '#fff',
    },
    newBadge: {
        position: 'absolute',
        bottom: -5,
        right: -5,
        backgroundColor: '#22d3ee',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    newBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    username: {
        color: '#fff',
        fontSize: 26,
        fontWeight: '700',
        marginTop: BASE_AVATAR_TOP + AVATAR_SIZE + 16,
    },
    statsContainer: {
        flexDirection: 'row',
        marginTop: 12,
        alignItems: 'center',
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statNumber: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    editButtonContainer: {
        marginTop: 12,
    },
    editButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    editButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        paddingBottom: 100,
    },
    postsGrid: {
        padding: 1,
        minHeight: 500,
    },
    tripleRow: {
        flexDirection: 'row',
        marginBottom: 2,
    },
    doubleRow: {
        flexDirection: 'row',
        marginBottom: 2,
    },
    postItemTriple: {
        flex: 1,
        height: width / 3 - 2,
        margin: 1,
        position: 'relative',
    },
    postItemDouble: {
        flex: 1,
        height: width / 2 - 2,
        margin: 1,
        position: 'relative',
    },
    postImage: {
        width: '100%',
        height: '100%',
        borderRadius: 2,
    },
    postOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 4,
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
    },
    postStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    postStatText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
        paddingHorizontal: 20,
    },
    profileCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        zIndex: 1000,
    },
    profileInfo: {
        marginTop: 16,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    profileName: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
        marginRight: 8,
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#22c55e',
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifiedBadgeSmall: {
        backgroundColor: '#22c55e',
        width: 16,
        height: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileBio: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    profileStats: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    followButton: {
        backgroundColor: '#22c55e',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    followButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});
