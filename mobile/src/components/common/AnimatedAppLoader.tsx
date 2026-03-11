import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
    Easing,
    runOnJS
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface AnimatedAppLoaderProps {
    children: React.ReactNode;
}

/**
 * High-performance Splash Animation.
 * This version is 'Native-Safe' meaning it doesn't rely on expo-splash-screen
 * modules that might fail in experimental React 19 environments.
 */
export default function AnimatedAppLoader({ children }: AnimatedAppLoaderProps) {
    const [isAnimationFinished, setIsAnimationFinished] = useState(false);

    // Animation Shared Values
    const scale = useSharedValue(0.8);
    const rotation = useSharedValue(0);
    const containerOpacity = useSharedValue(1);

    // 1. Stage 1 Style: Pulsing and Rotating
    const blobStyle = useAnimatedStyle((() => {
        return {
            transform: [
                { scale: scale.value },
                { rotate: `${rotation.value}deg` as any }
            ],
        };
    }) as any);

    const containerStyle = useAnimatedStyle(() => {
        return {
            opacity: containerOpacity.value,
        };
    });

    useEffect(() => {
        // Endless Rotation
        rotation.value = withRepeat(
            withTiming(360, {
                duration: 6000, // Slower, more elegant
                easing: Easing.linear,
            }),
            -1,
            false
        );

        // Breathing Pulse
        scale.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
                withTiming(0.8, { duration: 1500, easing: Easing.inOut(Easing.sin) })
            ),
            -1,
            true
        );

        // Stage 2 Trigger
        const timer = setTimeout(() => {
            // Explosive Zoom In
            scale.value = withTiming(20, {
                duration: 900,
                easing: Easing.in(Easing.quad),
            });

            containerOpacity.value = withTiming(0, {
                duration: 700,
            }, (finished) => {
                if (finished) {
                    runOnJS(setIsAnimationFinished)(true);
                }
            });
        }, 2200);

        return () => clearTimeout(timer);
    }, []);

    // Once finished, we only return the app content
    if (isAnimationFinished) {
        return <View style={{ flex: 1, backgroundColor: '#0a192f' }}>{children}</View>;
    }

    return (
        <View style={styles.root}>
            {/* Premium Splash Overlay */}
            <Animated.View style={[styles.container, containerStyle]}>
                <Animated.View style={[styles.blobContainer, blobStyle]}>
                    <Image
                        source={require('../../../assets/blob.png')}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </Animated.View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#0a192f',
    },
    content: {
        ...StyleSheet.absoluteFillObject,
    },
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a192f',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
    },
    blobContainer: {
        width: width * 0.6,
        height: width * 0.6,
    },
    image: {
        width: '100%',
        height: '100%',
    },
});
