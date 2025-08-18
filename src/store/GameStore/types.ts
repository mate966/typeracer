import { Player } from '@/types/player';

export interface GameState {
    sentence: string;
    timeLeft: number;
    isGameActive: boolean;
    roundNumber: number;

    setSentence: (sentence: string) => void;
    setTimeLeft: (timeLeft: number) => void;
    setIsGameActive: (isGameActive: boolean) => void;
    setRoundNumber: (roundNumber: number) => void;
}
