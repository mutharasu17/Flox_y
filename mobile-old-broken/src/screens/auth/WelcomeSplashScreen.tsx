import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';
import { AuthStackParamList } from '../../navigation/types';

type WelcomeSplashScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Welcome'>;

interface Props {
    navigation: WelcomeSplashScreenNavigationProp;
}

const WelcomeSplashScreen: React.FC<Props> = ({ navigation }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('Onboarding');
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <LinearGradient
            colors={[Colors.primary, Colors.primaryLight]}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title}>Welcome to FaithConnect</Text>
                <Text style={styles.subtitle}>Your faith community, always with you</Text>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: Spacing.padding.screen,
    },
    title: {
        fontSize: Typography.fontSize.xxxl,
        fontWeight: Typography.fontWeight.bold,
        color: Colors.white,
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    subtitle: {
        fontSize: Typography.fontSize.md,
        color: Colors.white,
        textAlign: 'center',
    },
});

export default WelcomeSplashScreen;
