import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { PlayerInputState } from './types';

export const usePlayerStore = create<PlayerInputState>()(
    devtools((set, get) => ({
        userInput: '',
        wpm: 0,
        accuracy: 1,
        startTime: null,

        setUserInput: input => {
            set({ userInput: input });
            get().calculateStats(input);
        },

        calculateStats: input => {
            const state = get();
            if (!state.startTime) return;

            const timeElapsed = (Date.now() - state.startTime) / 1000 / 60;
            if (timeElapsed > 0) {
                const words = input
                    .trim()
                    .split(/\s+/)
                    .filter(word => word.length > 0).length;
                const calculatedWpm = Math.round(words / timeElapsed);

                set({ wpm: calculatedWpm });
            }
        },

        resetStats: () => {
            set({
                userInput: '',
                wpm: 0,
                accuracy: 1,
                startTime: null,
            });
        },

        startTyping: () => {
            set({ startTime: Date.now() });
        },
    }))
);
