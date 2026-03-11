import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, Dimensions, Easing, Image } from 'react-native';

const { width, height } = Dimensions.get('window');

/**
 * VORTEX MESH - HYPERSPACE TUNNEL THEME
 * A 3D-effect portal using 4 layers of rotating and pulsing blobs.
 */
export const VortexMesh = ({ children }) => {
    // Shared Rotation Values
    const spinAnim = useRef(new Animated.Value(0)).current;
    // Shared Pulse Value for the Core
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Continuous Global Rotation loop
        Animated.loop(
            Animated.timing(spinAnim, {
                toValue: 1,
                duration: 60000, // Base slow duration
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        // Core Pulse Animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.15, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
            ])
        ).start();
    }, []);

    // Interpolations for different speeds/directions
    const spinClockwiseSlow = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const spinCounterClockwiseMedium = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['360deg', '0deg'],
    });

    const spinClockwiseVerySlow = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={styles.container}>
            {/* Background Base */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: '#050a1a' }]} />

            {/* TUNNEL LAYERS */}
            <View style={styles.centerVortex} pointerEvents="none">

                {/* Layer 4: The Atmosphere (Very Slow) */}
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.blobLayer,
                        {
                            opacity: 0.15,
                            tintColor: '#4fd1c5',
                            transform: [{ scale: 3.5 }, { rotate: spinClockwiseVerySlow }]
                        }
                    ]}
                />

                {/* Layer 3: Outer Ring (Medium Speed Counter-Clockwise) */}
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.blobLayer,
                        {
                            opacity: 0.3,
                            tintColor: '#4fd1c5',
                            transform: [{ scale: 2.2 }, { rotate: spinCounterClockwiseMedium }]
                        }
                    ]}
                />

                {/* Layer 2: Inner Ring (Slow Clockwise) */}
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.blobLayer,
                        {
                            opacity: 0.5,
                            tintColor: '#4fd1c5',
                            transform: [{ scale: 1.5 }, { rotate: spinClockwiseSlow }]
                        }
                    ]}
                />

                {/* Layer 1: The Core (Pulses brightly) */}
                <Animated.Image
                    source={require('./blob.png')}
                    style={[
                        styles.blobLayer,
                        {
                            opacity: 0.9,
                            tintColor: '#4fd1c5',
                            transform: [{ scale: 0.8 }, { scale: pulseAnim }]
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
    centerVortex: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
    blobLayer: {
        position: 'absolute',
        width: width * 0.8,
        height: width * 0.8,
        resizeMode: 'contain',
    },
});
