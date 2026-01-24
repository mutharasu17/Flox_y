import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';
import { AuthStackParamList } from '../../navigation/types';

type AuthOptionsScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'AuthOptions'>;

interface Props {
    navigation: AuthOptionsScreenNavigationProp;
}

const AuthOptionsScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome</Text>
                <Text style={styles.subtitle}>Choose how you'd like to continue</Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => navigation.navigate('SignUp')}
                    >
                        <Text style={styles.primaryButtonText}>Continue with Email</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => {/* TODO: Phone auth */ }}
                    >
                        <Text style={styles.secondaryButtonText}>Continue with Phone</Text>
                    </TouchableOpacity>

                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Log In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <Text style={styles.terms}>
                By continuing, you agree to our{' '}
                <Text style={styles.termsLink}>Terms & Privacy Policy</Text>
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        justifyContent: 'space-between',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: Spacing.padding.screen,
    },
    title: {
        fontSize: Typography.fontSize.xxxl,
        fontWeight: Typography.fontWeight.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    subtitle: {
        fontSize: Typography.fontSize.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: Spacing.xl,
    },
    buttonContainer: {
        width: '100%',
    },
    primaryButton: {
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        borderRadius: Spacing.borderRadius.small,
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    primaryButtonText: {
        color: Colors.white,
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        paddingVertical: Spacing.md,
        borderRadius: Spacing.borderRadius.small,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.primary,
        marginBottom: Spacing.md,
    },
    secondaryButtonText: {
        color: Colors.primary,
        fontSize: Typography.fontSize.md,
        fontWeight: Typography.fontWeight.semibold,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: Spacing.lg,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    dividerText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.textTertiary,
        marginHorizontal: Spacing.md,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.lg,
    },
    loginText: {
        fontSize: Typography.fontSize.md,
        color: Colors.textSecondary,
    },
    loginLink: {
        fontSize: Typography.fontSize.md,
        color: Colors.primary,
        fontWeight: Typography.fontWeight.semibold,
    },
    terms: {
        fontSize: Typography.fontSize.sm,
        color: Colors.textTertiary,
        textAlign: 'center',
        paddingHorizontal: Spacing.padding.screen,
        paddingBottom: Spacing.lg,
    },
    termsLink: {
        color: Colors.primary,
        textDecorationLine: 'underline',
    },
});

export default AuthOptionsScreen;
