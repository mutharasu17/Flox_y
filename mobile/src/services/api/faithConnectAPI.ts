import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Base URL handling for different environments
const getBaseUrl = () => {
    if (process.env.EXPO_PUBLIC_API_BASE_URL) return process.env.EXPO_PUBLIC_API_BASE_URL;
    // Android Emulator uses 10.0.2.2 to access localhost of the host machine
    if (Platform.OS === 'android') return 'http://10.0.2.2:5002/api';
    // Use your machine's current IP address so the physical phone can connect
    return 'http://192.168.0.127:5002/api';
};

// Create Axios instance
const apiClient = axios.create({
    baseURL: getBaseUrl(),
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Tiny event emitter for "Username Required" signals
type Listener = () => void;
const listeners: Listener[] = [];

export const onUsernameRequired = (callback: Listener) => {
    listeners.push(callback);
    return () => {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
    };
};

const emitUsernameRequired = () => {
    listeners.forEach((l) => l());
};

// REQUEST INTERCEPTOR: Attach Token
apiClient.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync('faith_connect_jwt'); // or 'firebaseToken' depending on your auth strategy
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR: Handle 426
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 426) {
            // 426 Upgrade Required - we use this for "Username Required" enforcement
            emitUsernameRequired();
        }
        return Promise.reject(error);
    }
);

export const FaithConnectAPI = {
    // Auth
    syncUser: (data: { firebaseUID: string; email: string; username?: string; displayName?: string }) =>
        apiClient.post('/auth/sync-firebase-user', data),
    forgotPassword: (email: string) =>
        apiClient.post('/auth/forgot-password', { email }),
    resetPassword: (data: { token: string; newPassword: string }) =>
        apiClient.post('/auth/reset-password', data),
    requestVerification: (email: string) =>
        apiClient.post('/auth/request-verification', { email }),

    // Username Setup
    checkUsernameAvailability: (username: string) =>
        apiClient.get(`/users/check-availability/${username}`),
    setupUsername: (data: { firebaseUID: string; username: string; email?: string; displayName?: string }) =>
        apiClient.post('/users/setup-username', data),

    // Prayers
    getPrayers: () => apiClient.get('/prayers/feed'),
    postPrayer: (data: { content: string; authorUID: string }) =>
        apiClient.post('/prayers', data),
    prayFor: (id: string) => apiClient.post(`/prayers/${id}/pray`),

    // User Profile
    getUserProfile: (firebaseUID: string) =>
        apiClient.get(`/users/${firebaseUID}`),

    // Messaging
    getConversation: (firebaseUID: string, otherUID: string) =>
        apiClient.get(`/messages/${firebaseUID}?otherUID=${otherUID}`),
    sendMessage: (data: { content: string; senderUID: string; receiverUID: string }) =>
        apiClient.post('/messages', data),
};

export default apiClient;
