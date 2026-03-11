import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Settings, User, ArrowLeft } from 'lucide-react-native';
import { DeepSpaceMesh } from '../../components/common/DeepSpaceMesh';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function ForgotPasswordScreen() {
    // --- AUTH LOGIC (UNTOUCHED) ---
    const [email, setEmail] = useState('');
    const navigation = useNavigation<any>();

    const handleResetPassword = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email');
            return;
        }
        Alert.alert(
            '✅ Check Your Email',
            'We\'ve sent a password reset link to your email.',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
        FaithConnectAPI.forgotPassword(email).catch(e => console.error(e));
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
                            <Text style={styles.subtitle}>Recover your access codes.</Text>
                        </View>

                        <Animated.View entering={FadeInUp.duration(1000)} style={styles.formContainer}>
                            <View style={styles.inputBox}>
                                <TextInput
                                    placeholder="Registered Email"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    style={styles.input}
                                    value={email}
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />
                            </View>

                            <TouchableOpacity
                                onPress={handleResetPassword}
                                style={styles.mainButton}
                            >
                                <Text style={styles.mainButtonText}>REQUEST RELINK</Text>
                            </TouchableOpacity>
                        </Animated.View>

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
    scrollContent: { flexGrow: 1, paddingHorizontal: 32, paddingTop: 40 },
    header: { marginBottom: 48 },
    title: { color: '#4fd1c5', fontSize: 44, fontWeight: 'bold', textShadowColor: '#4fd1c5', textShadowRadius: 15 },
    subtitle: { color: '#fff', opacity: 0.7, fontSize: 16, marginTop: 8 },
    formContainer: { gap: 16 },
    inputBox: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 18, paddingVertical: 14 },
    input: { color: '#fff', fontSize: 16 },
    mainButton: { backgroundColor: '#4fd1c5', paddingVertical: 18, borderRadius: 30, alignItems: 'center', marginTop: 24, shadowColor: '#4fd1c5', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
    mainButtonText: { color: '#0a192f', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 }
});
