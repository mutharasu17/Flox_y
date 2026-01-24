import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase/config';
import { Colors, Spacing } from '../../theme/theme';
import { useAuthStore } from '../../stores/authStore';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation<any>();
    const setUser = useAuthStore(state => state.setUser);

    const handleLogin = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // setUser(userCredential.user); // Auth listener in root usually handles this
        } catch (error: any) {
            Alert.alert("Login Error", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
                style={styles.forgotPassword}
            >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={styles.link}>
                <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: Spacing.l,
        justifyContent: 'center',
        backgroundColor: Colors.white,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: Spacing.xl,
        color: Colors.primary,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        padding: Spacing.m,
        borderRadius: 8,
        marginBottom: Spacing.m,
        fontSize: 16,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: Spacing.m,
    },
    forgotPasswordText: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: '500',
    },
    button: {
        backgroundColor: Colors.primary,
        padding: Spacing.m,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: Spacing.m,
    },
    buttonText: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    link: {
        alignItems: 'center',
    },
    linkText: {
        color: Colors.primary,
    },
});
