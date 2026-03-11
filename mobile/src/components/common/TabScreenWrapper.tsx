import React, { useEffect } from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    withSpring
} from 'react-native-reanimated';

interface TabScreenWrapperProps extends ViewProps {
    children: React.ReactNode;
}

/**
 * A shared wrapper that triggers a premium entry animation EVERY time 
 * the user switches back to this tab.
 */
export const TabScreenWrapper: React.FC<TabScreenWrapperProps> = ({ children, style, ...props }) => {
    const isFocused = useIsFocused();

    // Animation Shared Values
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(30);

    useEffect(() => {
        if (isFocused) {
            // Trigger animation when the tab becomes active
            opacity.value = withTiming(1, { duration: 600 });
            translateY.value = withSpring(0, { damping: 15, stiffness: 90 });
        } else {
            // Reset state immediately when leaving the tab so it can re-animate later
            opacity.value = 0;
            translateY.value = 30;
        }
    }, [isFocused]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ translateY: translateY.value }]
        };
    });

    return (
        <Animated.View
            style={[styles.container, style, animatedStyle]}
            {...props}
        >
            {children}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
