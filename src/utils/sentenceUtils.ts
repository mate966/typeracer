export interface WordRenderInfo {
    word: string;
    wordIndex: number;
    isCorrect: boolean;
    isCurrent: boolean;
    isCompleted: boolean;
}

export const analyzeSentence = (sentence: string, userInput: string): WordRenderInfo[] => {
    const words = sentence.split(' ');
    const userWords = userInput.split(' ');

    return words.map((word, wordIndex) => {
        const userWord = userWords[wordIndex] || '';
        const isCorrect = userWord === word;
        const isCurrent =
            wordIndex === userWords.length - 1 && userWords[userWords.length - 1] !== '';
        const isCompleted = wordIndex < userWords.length;

        return {
            word,
            wordIndex,
            isCorrect,
            isCurrent,
            isCompleted,
        };
    });
};

export const getWordClassName = (wordInfo: WordRenderInfo, styles: any): string => {
    if (wordInfo.isCompleted) {
        return wordInfo.isCorrect ? styles.correct : styles.incorrect;
    } else if (wordInfo.isCurrent) {
        return styles.current;
    } else {
        return styles.default;
    }
};
