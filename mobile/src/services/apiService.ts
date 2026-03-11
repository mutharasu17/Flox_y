import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { useAuthStore } from '../stores/authStore';

// Determine Host
const getBaseUrl = () => {
    if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL;
    // Use the machine's local IP for physical devices:
    const host = Platform.OS === 'android' ? '10.0.2.2' : '192.168.0.127';
    return `http://${host}:5001/api`;
};

const api = axios.create({
    baseURL: getBaseUrl(),
    headers: { 'Content-Type': 'application/json' }
});

// 1. Interceptor: Add JWT & firebaseUID
api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('fc_token');
    const firebaseUID = useAuthStore.getState().user?.uid;

    if (token) config.headers.Authorization = `Bearer ${token}`;

    // Rule: All requests include firebaseUID if available
    if (firebaseUID && config.method !== 'get') {
        if (config.data) {
            config.data.firebaseUID = firebaseUID;
        } else {
            config.data = { firebaseUID };
        }
    }

    return config;
});

// 2. Interceptor: Handle Token Refresh & 426
api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const originalRequest = error.config;

        // Handle 403 (Expired) by refreshing
        if (error.response?.status === 403 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = await SecureStore.getItemAsync('fc_refresh_token');
                const { data } = await axios.post(`${getBaseUrl()}/auth/refresh`, { refreshToken });

                await SecureStore.setItemAsync('fc_token', data.accessToken);
                api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;

                return api(originalRequest);
            } catch (refreshError) {
                useAuthStore.getState().signOut();
                return Promise.reject(refreshError);
            }
        }

        console.error('API Error:', {
            url: originalRequest.url,
            method: originalRequest.method,
            status: error.response?.status,
            data: error.response?.data,
            message: error.message
        });
        return Promise.reject(error);
    }
);

export const apiService = {
    // Auth
    syncUser: (data: any) => api.post('/auth/sync-firebase-user', data),

    // Users
    getUsers: () => api.get('/users'),
    getUserProfile: (uid: string) => api.get(`/users/${uid}`),
    setupUsername: (data: any) => api.post('/users/setup-username', data),
    updateProfile: (data: any) => api.post('/users/update-profile', data),

    // Prayers
    getPrayers: () => api.get('/prayers/feed'),
    postPrayer: (content: string) => api.post('/prayers', { content }),
    prayAction: (id: string) => api.post(`/prayers/${id}/pray`),

    // Messaging
    getConversations: () => api.get('/messages/conversations'),
    getOrCreateConversation: (otherUID: string) => api.post('/messages/get-or-create', { otherUID }),
    getMessages: (convId: string) => api.get(`/messages/${convId}/messages`),
    sendMessage: (convId: string, content: string) => api.post(`/messages/${convId}/messages`, { content }),
};

export default api;
