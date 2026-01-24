import { create } from 'zustand';

interface AuthState {
    user: any | null;
    setUser: (user: any) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: true,
    setUser: (user) => set({ user, isLoading: false }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    signOut: () => set({ user: null }),
}));
