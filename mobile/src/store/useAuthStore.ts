import { create } from 'zustand';
import { User } from 'firebase/auth';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
    serverUser: any | null; // User data from your backend
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    setServerUser: (user: any | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    token: null,
    serverUser: null,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    setToken: (token) => set({ token }),
    setServerUser: (serverUser) => set({ serverUser }),
    logout: () => set({ user: null, isAuthenticated: false, token: null, serverUser: null }),
}));
