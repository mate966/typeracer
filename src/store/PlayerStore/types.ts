export interface PlayerInputState {
    userInput: string;
    wpm: number;
    accuracy: number;
    startTime: number | null;

    setUserInput: (input: string) => void;
    calculateStats: (sentence: string) => void;
    resetStats: () => void;
    startTyping: () => void;
}
