import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { SAMPLE_SENTENCES, ROUND_DURATION } from '@/utils/gameConstants';
import { saveToStorage, initializeStorageSync } from '@/utils/storageUtils';
import { Player } from '@/types/player';

export interface GameState {
    sentence: string;
    isGameActive: boolean;

    setIsGameActive: (isGameActive: boolean) => void;

    startNewRound: () => void;
    endRound: () => void;
    updateTimer: () => void;
    resetGame: () => void;
}

export const useGameStore = create<GameState>()(
    devtools(
        (set, get) => ({
            sentence: SAMPLE_SENTENCES[0],
            isGameActive: false,

            setIsGameActive: isGameActive => set(() => ({ isGameActive })),

            startNewRound: () => {
                const currentState = get();
                const randomSentence =
                    SAMPLE_SENTENCES[Math.floor(Math.random() * SAMPLE_SENTENCES.length)];

                set(() => ({
                    sentence: randomSentence,
                    timeLeft: ROUND_DURATION,
                    isGameActive: true,
                }));

                saveToStorage({
                    ...currentState,
                    sentence: randomSentence,
                    timeLeft: ROUND_DURATION,
                    isGameActive: true,
                });
            },

            endRound: () => {
                const currentState = get();
                set(() => ({ isGameActive: false }));
                saveToStorage({ ...currentState, isGameActive: false });
            },

            updateTimer: () => {
                const currentState = get();
                if (!currentState.isGameActive) return;

                saveToStorage({
                    ...currentState,
                });
            },

            resetGame: () => {
                const newState = {
                    sentence: SAMPLE_SENTENCES[0],
                    isGameActive: false,
                };
                set(() => newState);
                saveToStorage(newState);
            },
        }),
        {
            name: 'game-store',
        }
    )
);

if (typeof window !== 'undefined') {
    initializeStorageSync(useGameStore.setState);
}

export const useGameSelectors = () => {
    const sentence = useGameStore(state => state.sentence);
    const isGameActive = useGameStore(state => state.isGameActive);

    return {
        sentence,
        isGameActive,
    };
};

export const useGameActions = () => {
    const setIsGameActive = useGameStore(state => state.setIsGameActive);
    const startNewRound = useGameStore(state => state.startNewRound);
    const endRound = useGameStore(state => state.endRound);
    const updateTimer = useGameStore(state => state.updateTimer);

    return {
        setIsGameActive,
        startNewRound,
        endRound,
        updateTimer,
    };
};
