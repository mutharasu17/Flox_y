import { create } from 'zustand';

interface AuthState {
    user: any | null;
    hasUsername: boolean;
    isNewUser: boolean;
    isLoading: boolean;
    setUser: (user: any) => void;
    setHasUsername: (has: boolean) => void;
    setIsNewUser: (isNew: boolean) => void;
    setIsLoading: (loading: boolean) => void;
    signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    hasUsername: false,
    isNewUser: false,
    isLoading: true,
    setUser: (user) => set({ user, isLoading: false }),
    setHasUsername: (has) => set({ hasUsername: has }),
    setIsNewUser: (isNew) => set({ isNewUser: isNew }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    signOut: () => set({ user: null, hasUsername: false, isNewUser: false }),
}));
