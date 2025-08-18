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
            const targetSentence = get().targetSentence || '';

            let correctChars = 0;
            for (let i = 0; i < Math.min(input.length, targetSentence.length); i++) {
                if (input[i] === targetSentence[i]) {
                    correctChars++;
                }
            }

            const calculatedAccuracy = input.length > 0 ? correctChars / input.length : 1;

            if (state.startTime) {
                const timeElapsed = (Date.now() - state.startTime) / 1000 / 60;
                if (timeElapsed > 0) {
                    const words = input
                        .trim()
                        .split(/\s+/)
                        .filter(word => word.length > 0).length;
                    const calculatedWpm = Math.round(words / timeElapsed);

                    set({
                        wpm: calculatedWpm,
                        accuracy: Math.round(calculatedAccuracy * 100) / 100,
                    });
                    return;
                }
            }

            set({
                accuracy: Math.round(calculatedAccuracy * 100) / 100,
            });
        },

        resetStats: () => {
            set({
                userInput: '',
                wpm: 0,
                accuracy: 1,
                startTime: null,
                targetSentence: '',
            });
        },

        startTyping: () => {
            set({ startTime: Date.now() });
        },

        setTargetSentence: (sentence: string) => {
            set({ targetSentence: sentence });
        },
    }))
);
