import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const AnimatedBlurCircle = ({ color, size, initialX, initialY, duration }: any) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);

    useEffect(() => {
        translateX.value = withRepeat(
            withTiming(Math.random() * 100 - 50, { duration, easing: Easing.inOut(Easing.sin) }),
            -1,
            true
        );
        translateY.value = withRepeat(
            withTiming(Math.random() * 100 - 50, { duration: duration * 1.2, easing: Easing.inOut(Easing.sin) }),
            -1,
            true
        );
        scale.value = withRepeat(
            withTiming(1.2, { duration: duration * 0.8, easing: Easing.inOut(Easing.sin) }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { scale: scale.value }
            ] as any,
        };
    });

    return (
        <Animated.View
            style={[
                styles.blurCircle,
                {
                    backgroundColor: color,
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    left: initialX,
                    top: initialY,
                },
                animatedStyle,
            ]}
        />
    );
};

export const LiquidMesh: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#0a192f', '#0f172a', '#1e1b4b']}
                style={StyleSheet.absoluteFill}
            />

            <View style={StyleSheet.absoluteFill}>
                <AnimatedBlurCircle
                    color="rgba(79, 209, 197, 0.2)"
                    size={300}
                    initialX={-50}
                    initialY={100}
                    duration={8000}
                />
                <AnimatedBlurCircle
                    color="rgba(34, 211, 238, 0.15)"
                    size={400}
                    initialX={width - 200}
                    initialY={height * 0.4}
                    duration={10000}
                />
                <AnimatedBlurCircle
                    color="rgba(59, 130, 246, 0.1)"
                    size={350}
                    initialX={50}
                    initialY={height * 0.7}
                    duration={12000}
                />
            </View>

            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a192f',
    },
    blurCircle: {
        position: 'absolute',
        opacity: 0.6,
        // In React Native, blur is hard without extra libs, 
        // but large semi-transparent circles with overlap create a similar look.
    }
});
