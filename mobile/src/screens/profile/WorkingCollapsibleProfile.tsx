import React from 'react';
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
    Extrapolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 280;
const COLLAPSED_HEIGHT = 80;
const SCROLL_DISTANCE = HEADER_HEIGHT - COLLAPSED_HEIGHT;

// Dummy data for posts
const generatePosts = () => {
    const posts = [];
    for (let i = 1; i <= 30; i++) {
        posts.push({
            id: i,
            image: `https://picsum.photos/seed/post${i}/200/200`,
            likes: Math.floor(Math.random() * 1000),
            comments: Math.floor(Math.random() * 100),
        });
    }
    return posts;
};

export default function WorkingCollapsibleProfile() {
    const [posts] = React.useState(generatePosts());
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();
    
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    // Header height animation - keep it fixed
    const headerStyle = useAnimatedStyle(() => {
        return {
            height: HEADER_HEIGHT, // Fixed height, no animation
        };
    });

    // Avatar animation - move to top-left when scrolled, keep blue card fixed
    const avatarStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [1, 0.25], // Larger final size
            Extrapolate.CLAMP
        );

        const translateX = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [0, -width / 2 + 30], // Move to top-left
            Extrapolate.CLAMP
        );

        const translateY = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [0, -50], // Move up less since header is fixed
            Extrapolate.CLAMP
        );

        const opacity = interpolate(
            scrollY.value,
            [0, 100],
            [1, 0],
            Extrapolate.CLAMP
        );

        return {
            transform: [
                { scale },
                { translateX },
                { translateY }
            ] as any,
            opacity,
        };
    });

    // Username opacity
    const usernameStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, 80],
            [1, 0],
            Extrapolate.CLAMP
        );

        return {
            opacity,
        };
    });

    // Stats opacity
    const statsStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, 80],
            [1, 0],
            Extrapolate.CLAMP
        );

        return {
            opacity,
        };
    });

    // Collapsed username appears
    const collapsedUsernameStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [100, 180],
            [0, 1],
            Extrapolate.CLAMP
        );

        return {
            opacity,
        };
    });

    // Small avatar appears
    const collapsedAvatarStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [100, 180],
            [0, 1],
            Extrapolate.CLAMP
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
                <LinearGradient
                    colors={['#0f172a', '#1e3a8a']}
                    style={StyleSheet.absoluteFillObject}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                />
                
                {/* Back Button */}
                <TouchableOpacity 
                    style={[styles.backButton, { paddingTop: insets.top + 10 }]}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>

                {/* Collapsed Username */}
                <Animated.View 
                    style={[
                        styles.collapsedUsername, 
                        collapsedUsernameStyle,
                        { paddingTop: insets.top + 10 }
                    ]}
                >
                    <Text style={styles.collapsedUsernameText}>@muthu_17</Text>
                </Animated.View>

                {/* Small Avatar */}
                <Animated.View 
                    style={[
                        styles.collapsedAvatar,
                        collapsedAvatarStyle,
                        { paddingTop: insets.top + 10 }
                    ]}
                >
                    <Image
                        source={{ uri: 'https://picsum.photos/seed/avatar/150/150' }}
                        style={styles.collapsedAvatarImage}
                    />
                </Animated.View>

                {/* Large Avatar - Centered */}
                <Animated.View style={[styles.avatarContainer, avatarStyle]}>
                    <Image
                        source={{ uri: 'https://picsum.photos/seed/avatar/150/150' }}
                        style={styles.avatar}
                    />
                    <View style={styles.newBadge}>
                        <Text style={styles.newBadgeText}>NEW</Text>
                    </View>
                </Animated.View>

                {/* Username */}
                <Animated.View style={usernameStyle}>
                    <Text style={styles.username}>@muthu_17</Text>
                </Animated.View>

                {/* Stats */}
                <Animated.View style={[styles.statsContainer, statsStyle]}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>1.2K</Text>
                        <Text style={styles.statLabel}>Followers</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>847</Text>
                        <Text style={styles.statLabel}>Following</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>42</Text>
                        <Text style={styles.statLabel}>Posts</Text>
                    </View>
                </Animated.View>

                {/* Edit Profile Button */}
                <Animated.View style={[styles.editButtonContainer, statsStyle]}>
                    <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditProfile')}>
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </Animated.View>
            </Animated.View>

            {/* Scrollable Content - Use Animated.ScrollView */}
            <Animated.ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollViewContent}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* Posts Grid */}
                <View style={styles.postsGrid}>
                    {posts.map((post) => (
                        <TouchableOpacity key={post.id} style={styles.postItem}>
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
                    ))}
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
        zIndex: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    backButton: {
        position: 'absolute',
        left: 20,
        zIndex: 1001,
    },
    collapsedUsername: {
        position: 'absolute',
        left: 60, // Adjusted for larger avatar
        zIndex: 1001,
    },
    collapsedUsernameText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    collapsedAvatar: {
        position: 'absolute',
        left: 20,
        zIndex: 1001,
    },
    collapsedAvatarImage: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
        borderWidth: 2,
        borderColor: '#fff',
    },
    avatarContainer: {
        position: 'absolute',
        zIndex: 10,
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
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
        fontSize: 22,
        fontWeight: '700',
        marginTop: 8,
    },
    statsContainer: {
        flexDirection: 'row',
        marginTop: 15,
        alignItems: 'center',
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statNumber: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    editButtonContainer: {
        marginTop: 15,
    },
    editButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 25,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    editButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
        marginTop: HEADER_HEIGHT,
    },
    scrollViewContent: {
        paddingBottom: 100,
    },
    postsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 1,
    },
    postItem: {
        width: width / 3 - 2,
        height: width / 3 - 2,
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
});
