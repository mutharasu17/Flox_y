import { create } from 'zustand';

interface AuthState {
    user: any | null;
    hasUsername: boolean;
    setUser: (user: any) => void;
    setHasUsername: (has: boolean) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    hasUsername: false,
    isLoading: true,
    setUser: (user) => set({ user, isLoading: false }),
    setHasUsername: (has) => set({ hasUsername: has }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    signOut: () => set({ user: null, hasUsername: false }),
}));
