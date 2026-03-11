import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Dimensions, Image, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../../services/firebase/config';
import { updateProfile, signOut } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { LinearGradient } from 'expo-linear-gradient';
import { VortexMesh } from '../../components/common/VortexMesh';
import { TabScreenWrapper } from '../../components/common/TabScreenWrapper';
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    interpolate,
    Extrapolation,
    withTiming,
    withSpring,
    withDelay,
    withRepeat,
    withSequence,
    FadeIn,
    FadeInDown,
    Layout,
    ZoomIn
} from 'react-native-reanimated';
import { apiService } from '../../services/apiService';

const { width, height: screenHeight } = Dimensions.get('window');

// 1. DIMENSIONS & THRESHOLDS
const HEADER_MAX_HEIGHT = 440;
const HEADER_MIN_HEIGHT = 110;
const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

// Avatar dimensions
const AVATAR_LARGE_SIZE = 180; // Large square avatar
const AVATAR_SMALL_SIZE = 90;   // Small avatar when scrolled
const AVATAR_SCROLL_THRESHOLD = 200; // When to start moving to username

const POSTS = Array.from({ length: 21 }).map((_, i) => ({
    id: i.toString(),
    image: `https://picsum.photos/seed/${i + 800}/400/400`,
}));

export default function ProfileScreen() {
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();
    const { user, setUser } = useAuthStore();

    // STATE logic
    const [isEditing, setIsEditing] = useState(!user?.displayName);
    const [displayName, setDisplayName] = useState(user?.displayName || '');
    const [bio, setBio] = useState('Designing the next generation of Social Finance with Floxy. 🚀');
    const [username, setUsername] = useState<string | null>(null);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(user?.photoURL || null);
    const [loading, setLoading] = useState(true);

    // Animation Shared Values
    const scrollY = useSharedValue(0);
    const professionalFade = useSharedValue(0);
    const elegantSlide = useSharedValue(0);
    const smoothScale = useSharedValue(0.95);
    const contentOffset = useSharedValue(40);
    const corporateGlow = useSharedValue(0.2);
    const pageSwitchAnimation = useSharedValue(0);

    useEffect(() => {
        // PROFESSIONAL ANIMATION SEQUENCE
        // 1. Elegant fade-in
        professionalFade.value = withDelay(200, withTiming(1, { duration: 1200 }));

        // 2. Smooth slide animation
        elegantSlide.value = withDelay(300, withTiming(1, { duration: 1000 }));

        // 3. Professional scale
        smoothScale.value = withDelay(400, withTiming(1, { duration: 800 }));

        // 4. Page switch animation - triggers every time
        pageSwitchAnimation.value = withDelay(500, withTiming(1, { duration: 700 }));

        // 5. Corporate glow pulse
        corporateGlow.value = withRepeat(
            withTiming(0.4, { duration: 3000 }),
            -1,
            true
        );

        // 6. Content materialize
        contentOffset.value = withDelay(600, withSpring(0, { damping: 20 }));
    }, []);

    useFocusEffect(
        useCallback(() => {
            if (user) {
                setAvatarUrl(user.photoURL);
                setDisplayName(user.displayName || '');
                getDoc(doc(db, 'users', user.uid)).then((snap) => {
                    if (snap.exists()) {
                        const data = snap.data();
                        setUsername(data.username);
                        if (data.bio) setBio(data.bio);
                    }
                });
            }
        }, [user])
    );

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled && user) {
            const uri = result.assets[0].uri;
            setAvatarUrl(uri);
            try {
                await updateProfile(user, { photoURL: uri });
                await updateDoc(doc(db, 'users', user.uid), { photoURL: uri });
                await apiService.updateProfile({ avatarUrl: uri });
                setUser({ ...user, photoURL: uri });
            } catch (error) {
                console.error('Image upload error:', error);
            }
        }
    };

    const handleLogout = async () => {
        Alert.alert('Ejecting from Core', 'Are you sure you want to decouple from the universe?', [
            { text: 'Stay Connected', style: 'cancel' },
            {
                text: 'Eject',
                style: 'destructive',
                onPress: async () => {
                    await signOut(auth);
                    useAuthStore.getState().signOut();
                }
            }
        ]);
    };

    const handleSaveProfile = async () => {
        if (!user) return;

        const usernameVal = username || '';
        if (usernameVal.length < 3 || !/^[a-z0-9_]+$/.test(usernameVal)) {
            Alert.alert('Frequency Error', 'Identity must be 3-20 chars (lowercase, numbers, underscores).');
            return;
        }

        setUser({ ...user, displayName, photoURL: avatarUrl });
        setIsEditing(false);

        const sync = async () => {
            try {
                const currentUser = auth.currentUser;
                const tasks = [];
                if (currentUser) tasks.push(updateProfile(currentUser, { displayName, photoURL: avatarUrl || undefined }));
                tasks.push(updateDoc(doc(db, 'users', user.uid), { username, displayName, bio, photoURL: avatarUrl }));
                tasks.push(apiService.updateProfile({ username, displayName, bio, avatarUrl }));
                await Promise.all(tasks);
            } catch (e) {
                console.error('Sync failed', e);
            }
        };
        sync();
    };

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    // --- LIQUID ANIMATION STYLES ---

    const headerStyle = useAnimatedStyle(() => {
        const height = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT], Extrapolation.CLAMP);
        const borderRadius = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [50, 0], Extrapolation.CLAMP); // Rounder start

        return {
            height,
            borderBottomLeftRadius: borderRadius,
            borderBottomRightRadius: borderRadius
            // Removed 3D tilt for cleaner liquid look
        };
    });

    const portalBlurStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [0, 0.95], Extrapolation.CLAMP);
        return { opacity, backgroundColor: '#050a1a' };
    });

    const avatarStyle = useAnimatedStyle(() => {
        // Professional elegant effect with square avatar and scroll positioning
        const scale = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [smoothScale.value, 0.35], Extrapolation.CLAMP);
        
        // Avatar size changes from large square to small
        const avatarSize = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [AVATAR_LARGE_SIZE, AVATAR_SMALL_SIZE], Extrapolation.CLAMP);
        
        // Position calculations
        const initialTop = 80; // Initial position: higher up
        const finalTop = 40; // Final position: top username area
        
        // Horizontal position: center initially, then near username when scrolled
        const initialLeft = (width - AVATAR_LARGE_SIZE) / 20; // Center initially
        const finalLeft = 20; // Near username when scrolled
        
        // Smooth transitions
        const translateY = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [initialTop, finalTop], Extrapolation.CLAMP);
        const translateX = interpolate(scrollY.value, [0, SCROLL_DISTANCE], [initialLeft, finalLeft], Extrapolation.CLAMP);
        const elegantY = interpolate(elegantSlide.value, [0, 1], [10, 0]);

        return {
            width: avatarSize,
            height: avatarSize,
            borderRadius: interpolate(scrollY.value, [0, SCROLL_DISTANCE], [20, AVATAR_SMALL_SIZE / 2], Extrapolation.CLAMP), // Square to circle
            transform: [
                { translateY: translateY + elegantY },
                { translateX: translateX },
                { scale: scale },
            ] as any,
            opacity: professionalFade.value,
            shadowColor: '#2C3E50',
            shadowOpacity: corporateGlow.value * 0.3,
            shadowRadius: 12,
            borderWidth: 1,
            borderColor: `rgba(44, 62, 80, ${corporateGlow.value * 0.4})`,
            zIndex: 150, // Higher z-index to appear above header elements
        };
    });

    const detailsStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, SCROLL_DISTANCE / 2], [professionalFade.value, 0], Extrapolation.CLAMP);
        const translateY = interpolate(scrollY.value, [0, SCROLL_DISTANCE / 2], [contentOffset.value, 30], Extrapolation.CLAMP);
        const elegantY = interpolate(elegantSlide.value, [0, 1], [5, 0]);

        return {
            opacity,
            transform: [{ translateY: translateY + elegantY }]
        };
    });

    const statsBloomStyle = useAnimatedStyle(() => {
        // Professional elegant effect
        const scale = interpolate(scrollY.value, [0, 50], [smoothScale.value, 0.9], Extrapolation.CLAMP);
        return { 
            opacity: professionalFade.value, 
            transform: [{ scale }],
            backgroundColor: `rgba(44, 62, 80, ${corporateGlow.value * 0.08})`,
            borderColor: `rgba(44, 62, 80, ${corporateGlow.value * 0.3})`,
            borderWidth: 1,
            shadowColor: '#2C3E50',
            shadowOpacity: corporateGlow.value * 0.2,
            shadowRadius: 8,
        };
    });

    const miniNameStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [SCROLL_DISTANCE * 0.8, SCROLL_DISTANCE], [0, 1], Extrapolation.CLAMP);
        return { opacity, transform: [{ translateX: interpolate(scrollY.value, [SCROLL_DISTANCE * 0.8, SCROLL_DISTANCE], [15, 0], Extrapolation.CLAMP) }] };
    });

    if (isEditing) {
        return (
            <VortexMesh>
                <TabScreenWrapper style={styles.centerFlow}>
                    <Animated.View entering={FadeInDown.duration(800)} style={styles.setupCard}>
                        <Text style={styles.brandTitleMini}>NEW UNIVERSE</Text>
                        <Text style={styles.setupTitle}>CORE IDENTITY</Text>

                        <TouchableOpacity onPress={pickImage} style={styles.setupAvatarContainer}>
                            <View style={styles.glassDiskSetup}>
                                {avatarUrl ? (
                                    <Image source={{ uri: avatarUrl }} style={styles.fullImage} />
                                ) : (
                                    <Ionicons name="finger-print" size={40} color="#4fd1c5" />
                                )}
                            </View>
                        </TouchableOpacity>

                        <View style={styles.glassInputGroup}>
                            <TextInput
                                style={styles.setupInput}
                                placeholder="unique_handle"
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                value={username || ''}
                                onChangeText={(text) => setUsername(text.replace(/\s/g, '').toLowerCase())}
                                autoCapitalize="none"
                            />
                            <TextInput
                                style={styles.setupInput}
                                placeholder="display_name"
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                value={displayName}
                                onChangeText={setDisplayName}
                            />
                            <TextInput
                                style={[styles.setupInput, { height: 80 }]}
                                placeholder="transmission_bio"
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                value={bio}
                                onChangeText={setBio}
                                multiline
                            />
                        </View>

                        <TouchableOpacity style={styles.saveBtn} onPress={handleSaveProfile}>
                            <Text style={styles.saveBtnText}>INITIATE SYNC</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.logoutLink} onPress={handleLogout}>
                            <Text style={styles.logoutLinkText}>Decouple Axis</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </TabScreenWrapper>
            </VortexMesh>
        );
    }

    return (
        <View style={styles.container}>
            {/* PROFESSIONAL ELEGANT BACKGROUND */}
            <View style={styles.professionalBackground}>
                {/* Subtle gradient overlay */}
                <Animated.View 
                    style={[
                        styles.professionalGradient,
                        {
                            opacity: corporateGlow.value * 0.3,
                        }
                    ]} 
                />
                
                {/* Elegant geometric patterns */}
                {[...Array(8)].map((_, i) => (
                    <Animated.View
                        key={i}
                        style={[
                            styles.geometricAccent,
                            {
                                transform: [
                                    {
                                        rotate: `${interpolate(elegantSlide.value, [0, 1], [0, 360])}deg` 
                                    },
                                    {
                                        scale: interpolate(smoothScale.value, [0.95, 1], [0.8, 1])
                                    }
                                ] as any,
                                opacity: professionalFade.value * 0.1,
                                left: `${20 + (i * 10)}%`,
                                top: `${10 + (i * 8)}%`,
                            }
                        ]}
                    />
                ))}
            </View>
            {/* VORTEX CORE HEADER */}
            <Animated.View style={[styles.headerContainer, headerStyle, { zIndex: 100 }]}>
                <VortexMesh>
                    <Animated.View style={[StyleSheet.absoluteFill, portalBlurStyle]} />
                </VortexMesh>

                <View style={[styles.navBar, { top: insets.top + 10 }]}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.circleAction}>
                        <Ionicons name="chevron-back" size={24} color="#4fd1c5" />
                    </TouchableOpacity>

                    <Animated.View style={[styles.miniHeaderInfo, miniNameStyle]}>
                        <Text style={styles.miniHeaderUsername}>@{username || 'floxy_user'}</Text>
                    </Animated.View>

                    <View style={styles.headerActions}>
                        <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.circleAction}>
                            <Ionicons name="flash-outline" size={20} color="#4fd1c5" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleLogout} style={[styles.circleAction, { marginLeft: 12 }]}>
                            <Ionicons name="power-outline" size={20} color="#ff4d4d" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* THE SQUARE AVATAR */}
                <Animated.View style={[styles.avatarWrapper, avatarStyle]}>
                    <View style={[styles.glassDisk, { width: '100%', height: '100%' }]}>
                        <View style={[styles.avatarInner, { width: '100%', height: '100%' }]}>
                            {avatarUrl ? (
                                <Image source={{ uri: avatarUrl }} style={[styles.fullImage, { width: '100%', height: '100%' }]} />
                            ) : (
                                <Text style={[styles.avatarInitial, { fontSize: 60 }]}>
                                    {displayName ? displayName.charAt(0).toUpperCase() : '?'}
                                </Text>
                            )}
                        </View>
                        <View style={[styles.orbitRing, { width: '110%', height: '110%', left: '-5%', top: '-5%' }]} />
                    </View>
                    
                    {/* PROFESSIONAL ELEGANT EFFECT */}
                    <Animated.View 
                        style={[
                            styles.professionalAccent,
                            {
                                transform: [{ 
                                    translateY: interpolate(elegantSlide.value, [0, 1], [0, 130]) 
                                }],
                                opacity: professionalFade.value * 0.3,
                                backgroundColor: `rgba(44, 62, 80, ${corporateGlow.value * 0.15})`
                            }
                        ]} 
                    />
                </Animated.View>

                {/* PROFILE DETAILS - BIG BANG ENTRANCE */}
                <Animated.View style={[styles.profileDetails, detailsStyle]}>
                    <Animated.Text entering={FadeInDown.delay(400)} style={styles.cardUsername}>
                        @{username || 'identity_unassigned'}
                    </Animated.Text>
                    <Animated.Text entering={FadeInDown.delay(500)} style={styles.cardName}>
                        {displayName || 'Anonymous Entity'}
                    </Animated.Text>
                    <Animated.Text entering={FadeInDown.delay(600)} style={styles.cardBio}>
                        {bio}
                    </Animated.Text>
                </Animated.View>
            </Animated.View>

            {/* SCROLLABLE GRID FEED */}
            <Animated.ScrollView
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: HEADER_MAX_HEIGHT }}
                style={[styles.feedScroll, { zIndex: 50 }]}
            >
                <View style={styles.feedGrid}>
                    {POSTS.map((post, idx) => (
                        <Animated.View
                            entering={FadeInDown.delay(idx * 50).duration(500)}
                            key={post.id}
                            style={styles.feedItem}
                        >
                            <Image source={{ uri: post.image }} style={styles.gridImage} />
                            <LinearGradient
                                colors={['transparent', 'rgba(5, 10, 26, 0.4)']}
                                style={StyleSheet.absoluteFill}
                            />
                        </Animated.View>
                    ))}
                </View>
                <View style={{ height: 120 }} />
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050a1a' },
    centerFlow: { justifyContent: 'center', alignItems: 'center' },
    setupCard: {
        width: '90%',
        backgroundColor: 'rgba(5, 10, 26, 0.8)',
        borderRadius: 40,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.2)',
    },
    brandTitleMini: { color: '#4fd1c5', fontSize: 14, fontWeight: '900', letterSpacing: 4, marginBottom: 8 },
    setupTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 25, opacity: 0.6 },
    setupAvatarContainer: { width: 120, height: 120, marginBottom: 30 },
    glassDiskSetup: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 60,
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
    },
    glassInputGroup: { width: '100%', gap: 12 },
    setupInput: {
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 15,
        padding: 16,
        color: '#fff',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        fontWeight: '600'
    },
    saveBtn: {
        backgroundColor: '#4fd1c5',
        width: '100%',
        paddingVertical: 18,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 20,
        shadowColor: '#4fd1c5',
        shadowOpacity: 0.3,
        shadowRadius: 15
    },
    saveBtnText: { color: '#050a1a', fontWeight: '900', letterSpacing: 1 },
    logoutLink: { marginTop: 20 },
    logoutLinkText: { color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1 },

    // Header Styles
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: '#050a1a',
        alignItems: 'center',
        overflow: 'hidden',
    },
    navBar: {
        position: 'absolute',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 101,
    },
    circleAction: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    headerActions: { flexDirection: 'row', alignItems: 'center' },
    miniHeaderInfo: { position: 'absolute', left: 70 },
    miniHeaderUsername: { color: '#4fd1c5', fontSize: 16, fontWeight: '900', letterSpacing: 1 },

    avatarWrapper: {
        position: 'absolute',
        top: 8,
        zIndex: 102,
    },
    glassDisk: {
        width: 130,
        height: 130,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.3)',
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
    },
    avatarInner: {
        width: '100%',
        height: '100%',
        backgroundColor: '#050a1a',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    orbitRing: {
        position: 'absolute',
        width: 145,
        height: 145,
        borderRadius: 25,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: 'rgba(79, 209, 197, 0.2)',
        opacity: 0.5,
    },
    avatarInitial: { color: '#4fd1c5', fontSize: 48, fontWeight: '900' },
    fullImage: { width: '100%', height: '100%', resizeMode: 'cover' },

    profileDetails: {
        marginTop: 280, 
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 20,
    },
    cardUsername: { color: '#4fd1c5', fontSize: 14, fontWeight: '900', letterSpacing: 2 },
    cardName: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 4, textAlign: 'center' },
    cardBio: { color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 12, lineHeight: 20, fontSize: 14, fontWeight: '500' },

    statsContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        marginTop: 30,
        gap: 10,
    },
    statNode: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 20,
        paddingVertical: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    activeNode: {
        borderColor: 'rgba(79, 209, 197, 0.4)',
        backgroundColor: 'rgba(79, 209, 197, 0.05)',
    },
    sVal: { color: '#fff', fontSize: 20, fontWeight: '900' },
    sLab: { color: '#4fd1c5', fontSize: 10, marginTop: 4, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase' },

    // Feed Styles
    feedScroll: { flex: 1 },
    feedGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 2 },
    feedItem: {
        width: '33.33%',
        aspectRatio: 1,
        padding: 4,
    },
    gridImage: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        backgroundColor: '#112240',
    },
    scanline: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(128, 203, 196, 0.3)',
        shadowColor: '#80CBC4',
        shadowOpacity: 0.5,
        shadowRadius: 2,
    },
    hologramBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
        overflow: 'hidden',
    },
    professionalBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
        overflow: 'hidden',
    },
    professionalGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'linear-gradient(135deg, rgba(44, 62, 80, 0.1) 0%, rgba(52, 73, 94, 0.1) 100%)',
    },
    geometricAccent: {
        position: 'absolute',
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(44, 62, 80, 0.2)',
        borderWidth: 1,
        borderColor: 'rgba(44, 62, 80, 0.3)',
    },
    professionalAccent: {
        position: 'absolute',
        top: 0,
        left: -20,
        right: -20,
        height: 130,
        borderRadius: 65,
        filter: 'blur(25px)',
    },
    hologramGrid: {
        position: 'absolute',
        width: 2,
        height: 2,
        backgroundColor: 'rgba(128, 203, 196, 0.5)',
        borderRadius: 1,
    },
    hologramGlitch: {
        position: 'absolute',
        top: 0,
        left: -20,
        right: -20,
        height: 130,
        borderRadius: 65,
        filter: 'blur(15px)',
    },
    cosmicDustBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
        overflow: 'hidden',
    },
    cosmicDustParticle: {
        position: 'absolute',
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: 'rgba(128, 203, 196, 0.3)',
    },
    fullPageAurora: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
    },
    auroraWave1: {
        position: 'absolute',
        top: '10%',
        left: -100,
        width: '120%',
        height: 200,
        borderRadius: 100,
        filter: 'blur(40px)',
    },
    auroraWave2: {
        position: 'absolute',
        top: '30%',
        right: -100,
        width: '120%',
        height: 250,
        borderRadius: 125,
        filter: 'blur(50px)',
    },
    auroraWave3: {
        position: 'absolute',
        bottom: '20%',
        left: -50,
        width: '110%',
        height: 180,
        borderRadius: 90,
        filter: 'blur(35px)',
    },
});
