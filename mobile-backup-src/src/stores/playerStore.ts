import { create } from 'zustand';

interface PlayerState {
    isPlaying: boolean;
    currentTrack: any | null;
    togglePlay: () => void;
    setTrack: (track: any) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
    isPlaying: false,
    currentTrack: null,
    togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    setTrack: (track) => set({ currentTrack: track, isPlaying: true }),
}));
