import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Alert, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase/config';
import { DeepSpaceMesh } from '../../components/common/DeepSpaceMesh';
import { User, Chrome as GoogleIcon, Apple, Instagram, ArrowLeft } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAuthStore } from '../../stores/authStore';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';

export default function SignUpScreen() {
    // --- AUTH LOGIC (UNTOUCHED) ---
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const navigation = useNavigation<any>();
    const setIsNewUser = useAuthStore(state => state.setIsNewUser);

    const handleSignUp = async () => {
        setIsNewUser(true);
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            await updateProfile(user, { displayName: name });
            await setDoc(doc(db, 'users', user.uid), {
                email: user.email,
                displayName: name,
                createdAt: new Date(),
                uid: user.uid,
            });
            Alert.alert(
                '✅ Account Created!',
                'Your account has been created successfully.',
                [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
            );
            FaithConnectAPI.syncUser({
                firebaseUID: user.uid,
                email: user.email!,
                displayName: name,
            }).catch(e => console.error(e));
        } catch (error: any) {
            alert(error.message);
        }
    };

    return (
        <DeepSpaceMesh>
            <SafeAreaView style={styles.container}>
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                        <ArrowLeft stroke="#fff" size={24} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.signUpButton}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <User stroke="#fff" size={16} />
                        <Text style={styles.signUpButtonText}>Sign In</Text>
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                        <View style={styles.header}>
                            <Text style={styles.title}>New Universe</Text>
                            <Text style={styles.subtitle}>Begin your digital cycle.</Text>
                        </View>

                        <Animated.View entering={FadeInUp.duration(1000)} style={styles.formContainer}>
                            <View style={styles.inputBox}>
                                <TextInput
                                    placeholder="Full Name"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    style={styles.input}
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            <View style={styles.inputBox}>
                                <TextInput
                                    placeholder="Email Address"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    style={styles.input}
                                    value={email}
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                />
                            </View>

                            <View style={styles.inputBox}>
                                <TextInput
                                    placeholder="Access Code"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    style={styles.input}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                            </View>

                            <View style={styles.inputBox}>
                                <TextInput
                                    placeholder="Confirm Access"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    style={styles.input}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry
                                />
                            </View>

                            <TouchableOpacity
                                onPress={handleSignUp}
                                style={styles.mainButton}
                            >
                                <Text style={styles.mainButtonText}>CREATE ACCOUNT</Text>
                            </TouchableOpacity>
                        </Animated.View>

                        <View style={styles.socialGrid}>
                            <TouchableOpacity style={styles.socialCircle}><GoogleIcon stroke="#fff" size={20} /></TouchableOpacity>
                            <TouchableOpacity style={styles.socialCircle}><Apple stroke="#fff" size={20} fill="#fff" /></TouchableOpacity>
                            <TouchableOpacity style={styles.socialCircle}><Instagram stroke="#fff" size={20} /></TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </DeepSpaceMesh>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    topBar: { flexDirection: 'row', justifyContent: 'space-between', padding: 24 },
    iconButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 },
    signUpButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 16, borderRadius: 22, borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 },
    signUpButtonText: { color: '#fff', marginLeft: 8, fontWeight: '600' },
    scrollContent: { flexGrow: 1, paddingHorizontal: 32, paddingTop: 20 },
    header: { marginBottom: 32 },
    title: { color: '#4fd1c5', fontSize: 44, fontWeight: 'bold', textShadowColor: '#4fd1c5', textShadowRadius: 15 },
    subtitle: { color: '#fff', opacity: 0.7, fontSize: 16, marginTop: 8 },
    formContainer: { gap: 14 },
    inputBox: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 18, paddingVertical: 14 },
    input: { color: '#fff', fontSize: 16 },
    mainButton: { backgroundColor: '#4fd1c5', paddingVertical: 18, borderRadius: 30, alignItems: 'center', marginTop: 30, shadowColor: '#4fd1c5', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
    mainButtonText: { color: '#0a192f', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
    socialGrid: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 40 },
    socialCircle: { width: 54, height: 54, borderRadius: 27, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }
});
