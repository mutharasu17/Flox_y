import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withSequence,
    Easing
} from 'react-native-reanimated';

const AnimatedImage = Animated.createAnimatedComponent(Image);

export const AnimatedPlanet = () => {
    const translateY = useSharedValue(0);
    const rotate = useSharedValue(0);

    useEffect(() => {
        // Floating animation
        translateY.value = withRepeat(
            withSequence(
                withTiming(-15, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
                withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.sin) })
            ),
            -1,
            true
        );

        // Subtle rotation animation
        rotate.value = withRepeat(
            withTiming(360, { duration: 25000, easing: Easing.linear }),
            -1,
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateY: translateY.value },
                { rotate: `${rotate.value}deg` }
            ] as any,
        };
    });

    return (
        <View style={styles.container}>
            {/* Outer Glow */}
            <View style={styles.glow} />

            <Animated.View style={[styles.planetContainer, animatedStyle]}>
                <AnimatedImage
                    source={require('../../../assets/planet.png')}
                    style={styles.planet}
                    contentFit="cover"
                    transition={1000}
                />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 320,
        width: 320,
    },
    glow: {
        position: 'absolute',
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: '#22d3ee',
        opacity: 0.2,
        shadowColor: "#22d3ee",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 50,
    },
    planetContainer: {
        width: 300,
        height: 300,
        borderRadius: 150,
        overflow: 'hidden', // This crops the black corners of the generated image
        borderWidth: 1,
        borderColor: 'rgba(34, 211, 238, 0.3)',
    },
    planet: {
        width: '100%',
        height: '100%',
    },
});
