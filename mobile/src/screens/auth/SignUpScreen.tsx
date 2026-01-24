import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase/config';
import { Colors, Spacing } from '../../theme/theme';
import { useAuthStore } from '../../stores/authStore';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';

export default function SignUpScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const setUser = useAuthStore(state => state.setUser);

    const handleSignUp = async () => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            // 1. Create user document in Firestore
            await setDoc(doc(db, 'users', user.uid), {
                email: user.email,
                displayName: name,
                createdAt: new Date(),
                uid: user.uid,
            });

            // 2. Sync to Backend (Prisma)
            try {
                await FaithConnectAPI.syncUser({
                    firebaseUID: user.uid,
                    email: user.email!,
                    displayName: name,
                });
            } catch (syncError) {
                console.error('Backend sync failed:', syncError);
                // We don't block the user if sync fails, but we log it
            }

            // setUser(user); // Auth listener will handle state
        } catch (error: any) {
            Alert.alert("Sign Up Error", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create Account</Text>

            <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
            />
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

            <TouchableOpacity style={styles.button} onPress={handleSignUp}>
                <Text style={styles.buttonText}>Sign Up</Text>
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
});
