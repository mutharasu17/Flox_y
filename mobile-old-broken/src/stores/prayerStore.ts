import { create } from 'zustand';

interface PrayerState {
    prayers: any[];
    addPrayer: (prayer: any) => void;
    setPrayers: (prayers: any[]) => void;
}

export const usePrayerStore = create<PrayerState>((set) => ({
    prayers: [],
    addPrayer: (prayer) => set((state) => ({ prayers: [prayer, ...state.prayers] })),
    setPrayers: (prayers) => set({ prayers }),
}));
