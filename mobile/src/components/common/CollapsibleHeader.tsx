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
    Extrapolate,
    withTiming,
    runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 300;
const COLLAPSED_HEIGHT = 90;
const SCROLL_DISTANCE = HEADER_HEIGHT - COLLAPSED_HEIGHT;

interface CollapsibleHeaderProps {
    children: React.ReactNode;
    title?: string;
    showAvatar?: boolean;
    avatarUri?: string;
    username?: string;
    stats?: {
        followers?: string;
        following?: string;
        posts?: string;
    };
    onBackPress?: () => void;
    rightComponent?: React.ReactNode;
    backgroundColor?: string[];
    renderExpandedContent?: () => React.ReactNode;
    renderCollapsedContent?: () => React.ReactNode;
}

export default function CollapsibleHeader({
    children,
    title = "Title",
    showAvatar = false,
    avatarUri,
    username,
    stats,
    onBackPress,
    rightComponent,
    backgroundColor = ['#0f172a', '#1e3a8a'],
    renderExpandedContent,
    renderCollapsedContent,
}: CollapsibleHeaderProps) {
    const insets = useSafeAreaInsets();
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    // Header animated styles
    const headerStyle = useAnimatedStyle(() => {
        const height = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [HEADER_HEIGHT, COLLAPSED_HEIGHT],
            Extrapolate.CLAMP
        );

        return {
            height: height,
        };
    });

    // Avatar animated styles (if shown)
    const avatarStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [1, 0.3],
            Extrapolate.CLAMP
        );

        const translateX = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [0, -width / 2 + 40],
            Extrapolate.CLAMP
        );

        const translateY = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [0, -HEADER_HEIGHT / 2 + 20],
            Extrapolate.CLAMP
        );

        const opacity = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE * 0.7, SCROLL_DISTANCE],
            [1, 0.5, 0],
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

    // Title animated styles
    const titleStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE / 2, SCROLL_DISTANCE],
            [1, 0.5, 0],
            Extrapolate.CLAMP
        );

        const translateY = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE],
            [0, -30],
            Extrapolate.CLAMP
        );

        return {
            opacity,
            transform: [
                { translateY }
            ] as any,
        };
    });

    // Collapsed title styles
    const collapsedTitleStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [SCROLL_DISTANCE / 2, SCROLL_DISTANCE],
            [0, 1],
            Extrapolate.CLAMP
        );

        return {
            opacity,
        };
    });

    // Small avatar for collapsed state
    const collapsedAvatarStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [SCROLL_DISTANCE * 0.7, SCROLL_DISTANCE],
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
                    colors={backgroundColor as any}
                    style={StyleSheet.absoluteFillObject}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                />
                
                {/* Back Button */}
                {onBackPress && (
                    <TouchableOpacity 
                        style={[styles.backButton, { paddingTop: insets.top + 10 }]}
                        onPress={onBackPress}
                    >
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                )}

                {/* Right Component */}
                {rightComponent && (
                    <View style={[styles.rightComponent, { paddingTop: insets.top + 10 }]}>
                        {rightComponent}
                    </View>
                )}

                {/* Collapsed Title */}
                <Animated.View 
                    style={[
                        styles.collapsedTitle, 
                        collapsedTitleStyle,
                        { paddingTop: insets.top + 10 }
                    ]}
                >
                    <Text style={styles.collapsedTitleText}>{title}</Text>
                </Animated.View>

                {/* Small Avatar for collapsed state */}
                {showAvatar && (
                    <Animated.View 
                        style={[
                            styles.collapsedAvatar,
                            collapsedAvatarStyle,
                            { paddingTop: insets.top + 10 }
                        ]}
                    >
                        <Image
                            source={{ uri: avatarUri }}
                            style={styles.collapsedAvatarImage}
                        />
                    </Animated.View>
                )}

                {/* Expanded Content */}
                {renderExpandedContent ? (
                    renderExpandedContent()
                ) : (
                    <View style={styles.defaultExpandedContent}>
                        {showAvatar && (
                            <Animated.View style={[styles.avatarContainer, avatarStyle]}>
                                <Image
                                    source={{ uri: avatarUri }}
                                    style={styles.avatar}
                                />
                            </Animated.View>
                        )}
                        
                        <Animated.View style={titleStyle}>
                            <Text style={styles.title}>{title}</Text>
                        </Animated.View>

                        {stats && (
                            <View style={styles.statsContainer}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{stats.followers}</Text>
                                    <Text style={styles.statLabel}>Followers</Text>
                                </View>
                                <View style={styles.statDivider} />
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{stats.following}</Text>
                                    <Text style={styles.statLabel}>Following</Text>
                                </View>
                                <View style={styles.statDivider} />
                                <View style={styles.statItem}>
                                    <Text style={styles.statNumber}>{stats.posts}</Text>
                                    <Text style={styles.statLabel}>Posts</Text>
                                </View>
                            </View>
                        )}
                    </View>
                )}

                {/* Collapsed Content */}
                {renderCollapsedContent && (
                    <Animated.View 
                        style={[
                            styles.collapsedContent,
                            collapsedTitleStyle,
                            { paddingTop: insets.top + 10 }
                        ]}
                    >
                        {renderCollapsedContent()}
                    </Animated.View>
                )}
            </Animated.View>

            {/* Scrollable Content */}
            <Animated.ScrollView
                style={[styles.scrollView, { paddingTop: HEADER_HEIGHT }]}
                contentContainerStyle={styles.scrollViewContent}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {children}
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
    rightComponent: {
        position: 'absolute',
        right: 20,
        zIndex: 1001,
    },
    collapsedTitle: {
        position: 'absolute',
        left: 70,
        zIndex: 1001,
    },
    collapsedTitleText: {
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
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#fff',
    },
    collapsedContent: {
        position: 'absolute',
        right: 20,
        zIndex: 1001,
    },
    defaultExpandedContent: {
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'absolute',
        zIndex: 10,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#fff',
    },
    title: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '700',
        marginTop: 10,
    },
    statsContainer: {
        flexDirection: 'row',
        marginTop: 20,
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
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        paddingBottom: 100,
    },
});
