export interface PlayerInputState {
    userInput: string;
    wpm: number;
    accuracy: number;
    startTime: number | null;
    targetSentence: string;

    setUserInput: (input: string) => void;
    calculateStats: (input: string) => void;
    resetStats: () => void;
    startTyping: () => void;
    setTargetSentence: (sentence: string) => void;
}
