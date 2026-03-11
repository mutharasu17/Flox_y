import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, Dimensions, Easing, Image } from 'react-native';

const { width, height } = Dimensions.get('window');

/**
 * STAR COMPONENT
 * Endlessly floats upwards and twinkles to create depth texture.
 */
const Star = ({ delay }) => {
    const moveAnim = useRef(new Animated.Value(height + 50)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;
    const xPos = useRef(Math.random() * width).current;
    const size = useRef(Math.random() * 2 + 1).current;

    useEffect(() => {
        const startAnimation = () => {
            moveAnim.setValue(height + 50);
            opacityAnim.setValue(0);

            Animated.parallel([
                Animated.timing(moveAnim, {
                    toValue: -100,
                    duration: 12000 + Math.random() * 10000,
                    easing: Easing.linear,
                    useNativeDriver: true,
                    delay,
                }),
                Animated.sequence([
                    Animated.timing(opacityAnim, { toValue: 1, duration: 2000, useNativeDriver: true, delay }),
                    Animated.timing(opacityAnim, { toValue: 0.3, duration: 4000, useNativeDriver: true }),
                    Animated.timing(opacityAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
                ])
            ]).start(() => startAnimation());
        };
        startAnimation();
    }, []);

    return (
        <Animated.View
            style={[
                styles.star,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    left: xPos,
                    opacity: opacityAnim,
                    transform: [{ translateY: moveAnim }]
                }
            ]}
        />
    );
};

/**
 * DEEP SPACE MESH
 * Churning Nebula Effect with Overlapping Blobs + Twinkling Particle System
 */
export const DeepSpaceMesh = ({ children }) => {
    const spinAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Continuous Rotation
        Animated.loop(
            Animated.timing(spinAnim, { toValue: 1, duration: 40000, easing: Easing.linear, useNativeDriver: true })
        ).start();

        // Pulsing Nebula Breath
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.1, duration: 8000, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 8000, useNativeDriver: true }),
            ])
        ).start();
    }, []);

    const spin = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const reverseSpin = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['360deg', '0deg'],
    });

    return (
        <View style={styles.container}>
            {/* 1. Deep Base Background */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0a192f' }]} />

            {/* 2. Star Particles (Texture) */}
            {Array.from({ length: 20 }).map((_, i) => (
                <Star key={i} delay={i * 600} />
            ))}

            {/* 3. Churning Nebula (Overlapping Layers) */}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.nebula,
                        {
                            tintColor: '#4fd1c5', // Cyan
                            opacity: 0.12,
                            transform: [{ scale: pulseAnim }, { rotate: spin }]
                        }
                    ]}
                />
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.nebula,
                        {
                            tintColor: '#9f7aea', // Purple
                            opacity: 0.08,
                            right: -width * 0.2,
                            bottom: -height * 0.1,
                            transform: [{ scale: pulseAnim }, { rotate: reverseSpin }]
                        }
                    ]}
                />
            </View>

            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    star: {
        position: 'absolute',
        backgroundColor: '#fff',
        shadowColor: '#fff',
        shadowRadius: 5,
        shadowOpacity: 1,
    },
    nebula: {
        position: 'absolute',
        width: width * 1.6,
        height: width * 1.6,
        top: -height * 0.1,
        left: -width * 0.1,
    }
});
