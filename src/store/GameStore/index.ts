import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { SAMPLE_SENTENCES, ROUND_DURATION } from '@/utils/gameConstants';
import { saveToStorage, initializeStorageSync } from '@/utils/storageUtils';
import { Player } from '@/types/player';

export interface GameState {
    sentence: string;
    isGameActive: boolean;
    timeLeft: number;
    players: Player[];

    setIsGameActive: (isGameActive: boolean) => void;
    addPlayer: (player: Player) => void;
    updatePlayer: (id: string, updates: Partial<Player>) => void;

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
            timeLeft: ROUND_DURATION,
            players: [],

            setIsGameActive: isGameActive => set(() => ({ isGameActive })),

            addPlayer: (player: Player) => {
                const currentState = get();
                const existingPlayerIndex = currentState.players.findIndex(p => p.id === player.id);

                if (existingPlayerIndex >= 0) {
                    const updatedPlayers = [...currentState.players];
                    updatedPlayers[existingPlayerIndex] = {
                        ...updatedPlayers[existingPlayerIndex],
                        ...player,
                    };
                    set(() => ({ players: updatedPlayers }));
                } else {
                    set(() => ({ players: [...currentState.players, player] }));
                }
            },

            updatePlayer: (id: string, updates: Partial<Player>) => {
                const currentState = get();
                const playerIndex = currentState.players.findIndex(p => p.id === id);

                if (playerIndex >= 0) {
                    const updatedPlayers = [...currentState.players];
                    updatedPlayers[playerIndex] = { ...updatedPlayers[playerIndex], ...updates };
                    set(() => ({ players: updatedPlayers }));
                }
            },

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

                const newTimeLeft = currentState.timeLeft - 1;

                if (newTimeLeft <= 0) {
                    set(() => ({ isGameActive: false, timeLeft: 0 }));
                    saveToStorage({ ...currentState, isGameActive: false, timeLeft: 0 });
                } else {
                    set(() => ({ timeLeft: newTimeLeft }));
                    saveToStorage({ ...currentState, timeLeft: newTimeLeft });
                }
            },

            resetGame: () => {
                const newState = {
                    sentence: SAMPLE_SENTENCES[0],
                    isGameActive: false,
                    timeLeft: ROUND_DURATION,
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
    const timeLeft = useGameStore(state => state.timeLeft);
    const players = useGameStore(state => state.players);

    return {
        sentence,
        isGameActive,
        timeLeft,
        players,
    };
};

export const useGameActions = () => {
    const setIsGameActive = useGameStore(state => state.setIsGameActive);
    const startNewRound = useGameStore(state => state.startNewRound);
    const endRound = useGameStore(state => state.endRound);
    const updateTimer = useGameStore(state => state.updateTimer);
    const addPlayer = useGameStore(state => state.addPlayer);
    const updatePlayer = useGameStore(state => state.updatePlayer);

    return {
        setIsGameActive,
        startNewRound,
        endRound,
        updateTimer,
        addPlayer,
        updatePlayer,
    };
};
