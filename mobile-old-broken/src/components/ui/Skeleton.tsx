import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Colors from '../../constants/Colors';
import Spacing from '../../constants/Spacing';

interface SkeletonProps {
    width?: number | string;
    height?: number;
    borderRadius?: number;
    style?: any;
}

const Skeleton: React.FC<SkeletonProps> = ({
    width = '100%',
    height = 20,
    borderRadius = Spacing.borderRadius.small,
    style,
}) => {
    const animatedValue = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(animatedValue, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(animatedValue, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const opacity = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.7],
    });

    return (
        <Animated.View
            style={[
                styles.skeleton,
                {
                    width,
                    height,
                    borderRadius,
                    opacity,
                },
                style,
            ]}
        />
    );
};

const styles = StyleSheet.create({
    skeleton: {
        backgroundColor: Colors.lightGray,
    },
});

export default Skeleton;

// Preset skeleton components
export const SkeletonCard: React.FC = () => (
    <View style={styles.card}>
        <Skeleton height={200} style={{ marginBottom: Spacing.sm }} />
        <Skeleton width="80%" height={20} style={{ marginBottom: Spacing.xs }} />
        <Skeleton width="60%" height={16} />
    </View>
);

export const SkeletonList: React.FC<{ count?: number }> = ({ count = 5 }) => (
    <View>
        {Array.from({ length: count }).map((_, index) => (
            <View key={index} style={styles.listItem}>
                <Skeleton width={60} height={60} borderRadius={Spacing.borderRadius.small} />
                <View style={styles.listItemContent}>
                    <Skeleton width="70%" height={18} style={{ marginBottom: Spacing.xs }} />
                    <Skeleton width="50%" height={14} />
                </View>
            </View>
        ))}
    </View>
);

const styles2 = StyleSheet.create({
    card: {
        padding: Spacing.md,
        marginBottom: Spacing.md,
    },
    listItem: {
        flexDirection: 'row',
        padding: Spacing.md,
        marginBottom: Spacing.sm,
    },
    listItemContent: {
        flex: 1,
        marginLeft: Spacing.md,
        justifyContent: 'center',
    },
});

Object.assign(styles, styles2);
