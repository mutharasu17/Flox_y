import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';
import { AuthStackParamList } from '../../navigation/types';

const { width } = Dimensions.get('window');

type OnboardingScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Onboarding'>;

interface Props {
    navigation: OnboardingScreenNavigationProp;
}

const slides = [
    {
        id: '1',
        icon: 'book-outline' as keyof typeof Ionicons.glyphMap,
        title: 'Grow in Faith',
        description: 'Access inspiring sermons anytime, anywhere',
    },
    {
        id: '2',
        icon: 'hand-right-outline' as keyof typeof Ionicons.glyphMap,
        title: 'Never Pray Alone',
        description: 'Share requests and support your faith family',
    },
    {
        id: '3',
        icon: 'calendar-outline' as keyof typeof Ionicons.glyphMap,
        title: 'Stay Connected',
        description: 'Events, music, and community in one place',
    },
];

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            navigation.replace('AuthOptions');
        }
    };

    const handleSkip = () => {
        navigation.replace('AuthOptions');
    };

    const renderSlide = ({ item }: { item: typeof slides[0] }) => (
        <View style={styles.slide}>
            <Ionicons name={item.icon} size={100} color={Colors.gold} />
            <Text style={styles.slideTitle}>{item.title}</Text>
            <Text style={styles.slideDescription}>{item.description}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderSlide}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(event) => {
                    const index = Math.round(event.nativeEvent.contentOffset.x / width);
                    setCurrentIndex(index);
                }}
            />

            <View style={styles.footer}>
                <View style={styles.pagination}>
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={[styles.dot, index === currentIndex && styles.dotActive]}
                        />
                    ))}
                </View>

                <TouchableOpacity style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>
                        {currentIndex === slides.length - 1 ? 'Continue' : 'Next'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    skipButton: {
        position: 'absolute',
        top: 50,
        right: Spacing.md,
        zIndex: 1,
        padding: Spacing.sm,
    },
    skipText: {
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
        color: Colors.primary,
    },
    slide: {
        width,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.padding.screen * 2,
    },
    slideTitle: {
        fontSize: Typography.fontSize.xxl,
        fontWeight: Typography.fontWeight.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginTop: Spacing.xl,
        marginBottom: Spacing.md,
    },
    slideDescription: {
        fontSize: Typography.fontSize.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.md,
    },
    footer: {
        paddingHorizontal: Spacing.padding.screen,
        paddingBottom: Spacing.xl,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: Spacing.lg,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.lightGray,
        marginHorizontal: 4,
    },
    dotActive: {
        backgroundColor: Colors.gold,
        width: 24,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        borderRadius: Spacing.borderRadius.small,
        alignItems: 'center',
    },
    buttonText: {
        color: Colors.white,
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
    },
});

export default OnboardingScreen;
