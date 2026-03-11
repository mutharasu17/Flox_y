import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, Image, Dimensions, Easing, Text } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * HIGH-SPEED JELLY SPLASH (v10 - Performance Optimized)
 * - Removed all React State updates (useState) to eliminate render lag.
 * - Faster timings for a snappier, high-end feel.
 * - Purely native Animated sequences for keywords.
 */
const KEYWORDS = ["CONNECT", "SHARE", "INSPIRE", "DISCOVER"];
const TITLE_LETTERS = ["F", "l", "o", "x", "y"];

export default function JellySplash({ onFinish }) {
    // 1. Core Blob Values
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const scaleX = useRef(new Animated.Value(1)).current;
    const scaleY = useRef(new Animated.Value(1)).current;
    const floatAnim = useRef(new Animated.Value(0)).current;
    const portalScale = useRef(new Animated.Value(1)).current;
    const auraPulse = useRef(new Animated.Value(0.8)).current;
    const mainOpacity = useRef(new Animated.Value(1)).current;

    // 2. Performance Optimized Keyword Values (Array of Animated Values)
    const keywordAnims = useRef(KEYWORDS.map(() => new Animated.Value(0))).current;

    // 3. Staggered Letter Animations
    const letterAnims = useRef(TITLE_LETTERS.map(() => ({
        y: new Animated.Value(15),
        opacity: new Animated.Value(0),
        scale: new Animated.Value(0.7)
    }))).current;

    useEffect(() => {
        // --- A. FAST CONTINUOUS MOTIONS ---

        // Rotation (Faster: 8s)
        Animated.loop(
            Animated.timing(rotateAnim, { toValue: 1, duration: 8000, easing: Easing.linear, useNativeDriver: true })
        ).start();

        // High-Speed Morphing (3s cycle)
        Animated.loop(
            Animated.sequence([
                Animated.parallel([
                    Animated.timing(scaleX, { toValue: 1.05, duration: 1500, useNativeDriver: true }),
                    Animated.timing(scaleY, { toValue: 0.95, duration: 1500, useNativeDriver: true }),
                ]),
                Animated.parallel([
                    Animated.timing(scaleX, { toValue: 0.95, duration: 1500, useNativeDriver: true }),
                    Animated.timing(scaleY, { toValue: 1.05, duration: 1500, useNativeDriver: true }),
                ]),
            ])
        ).start();

        // Crisp Floating
        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, { toValue: -10, duration: 1800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
                Animated.timing(floatAnim, { toValue: 5, duration: 1800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
            ])
        ).start();

        // --- B. PURE NATIVE SEQUENCES (No Re-renders) ---

        // 1. Keyword Sequence (Native side only)
        const kwSequence = keywordAnims.map((opacity, i) => {
            return Animated.sequence([
                Animated.timing(opacity, { toValue: 0.6, duration: 400, useNativeDriver: true }),
                Animated.delay(400),
                Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
            ]);
        });
        Animated.sequence(kwSequence).start();

        // 2. High-Speed Letter Entrance
        const lettersEntrance = letterAnims.map((anim) =>
            Animated.parallel([
                Animated.spring(anim.y, { toValue: 0, friction: 8, tension: 50, useNativeDriver: true }),
                Animated.timing(anim.opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
                Animated.spring(anim.scale, { toValue: 1, friction: 8, useNativeDriver: true })
            ])
        );
        Animated.stagger(60, lettersEntrance).start();

        // --- C. SNAPPY EXIT ---
        const timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(portalScale, {
                    toValue: 100,
                    duration: 800,
                    easing: Easing.in(Easing.poly(3)),
                    useNativeDriver: true,
                }),
                Animated.timing(mainOpacity, { toValue: 0, duration: 600, delay: 100, useNativeDriver: true }),
                ...letterAnims.map(anim => Animated.timing(anim.scale, { toValue: 8, duration: 700, useNativeDriver: true }))
            ]).start(() => {
                if (onFinish) onFinish();
            });
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.View style={[styles.container, { opacity: mainOpacity }]}>

            {/* Keywords pre-rendered to avoid re-render lag */}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                {KEYWORDS.map((kw, i) => (
                    <Animated.View
                        key={i}
                        style={[
                            styles.keywordContainer,
                            {
                                opacity: keywordAnims[i],
                                transform: [{
                                    scale: keywordAnims[i].interpolate({
                                        inputRange: [0, 0.6],
                                        outputRange: [0.8, 1.25]
                                    })
                                }]
                            }
                        ]}
                    >
                        <Text style={styles.keywordText}>{kw}</Text>
                    </Animated.View>
                ))}
            </View>

            <Animated.View style={[styles.aura, { transform: [{ scale: 1.1 }] }]} />

            <Animated.View
                style={[
                    styles.blobWrapper,
                    {
                        transform: [
                            { scale: portalScale },
                            { translateY: floatAnim },
                            { rotate: spin },
                            { scaleX: scaleX },
                            { scaleY: scaleY },
                        ],
                    },
                ]}
            >
                <Image
                    source={require('./blob.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </Animated.View>

            <View style={styles.titleContainer}>
                <View style={styles.lettersRow}>
                    {TITLE_LETTERS.map((char, i) => (
                        <Animated.Text
                            key={i}
                            style={[
                                styles.letterText,
                                {
                                    opacity: letterAnims[i].opacity,
                                    transform: [
                                        { translateY: letterAnims[i].y },
                                        { scale: letterAnims[i].scale }
                                    ],
                                }
                            ]}
                        >
                            {char}
                        </Animated.Text>
                    ))}
                </View>
                <View style={styles.underline} />
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a192f',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
    },
    aura: {
        position: 'absolute',
        width: width * 0.4,
        height: width * 0.4,
        borderRadius: width * 0.2,
        backgroundColor: '#4fd1c5',
        opacity: 0.1,
        shadowColor: '#4fd1c5',
        shadowRadius: 50,
        shadowOpacity: 0.8,
        shadowOffset: { width: 0, height: 0 },
        zIndex: 1,
    },
    blobWrapper: {
        width: width * 0.55,
        height: width * 0.55,
        zIndex: 2,
    },
    keywordContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 0,
    },
    keywordText: {
        fontSize: 70,
        fontWeight: '900',
        color: '#4fd1c5',
        letterSpacing: 10,
        textShadowColor: 'rgba(79, 209, 197, 0.4)',
        textShadowRadius: 10,
    },
    image: {
        width: '100%',
        height: '100%',
        shadowColor: '#4fd1c5',
        shadowRadius: 15,
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 0 },
    },
    titleContainer: {
        position: 'absolute',
        bottom: 150,
        alignItems: 'center',
        zIndex: 3,
    },
    lettersRow: {
        flexDirection: 'row',
    },
    letterText: {
        fontSize: 52,
        fontWeight: '900',
        color: '#64ffda',
        letterSpacing: 2,
        textShadowColor: 'rgba(100, 255, 218, 0.6)',
        textShadowRadius: 15,
    },
    underline: {
        width: 80,
        height: 4,
        backgroundColor: '#48bfe3',
        marginTop: 6,
        borderRadius: 2,
    },
});
