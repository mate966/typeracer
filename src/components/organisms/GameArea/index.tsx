import React, { useCallback, useEffect, useMemo } from 'react';
import Timer from '@/components/atoms/Timer';
import PlayerStats from '@/components/molecules/PlayerStats';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { useGameStore } from '../../../store/GameStore';
import { usePlayerStore } from '../../../store/PlayerStore';
import { analyzeSentence, getWordClassName } from '@/utils/sentenceUtils';
import { gameAreaStyles } from './styles';

const GameArea: React.FC = () => {
    const { isGameActive, sentence, startNewRound, endRound, updateTimer, timeLeft } =
        useGameStore();
    const { userInput, setUserInput, resetStats, startTyping, wpm, accuracy, setTargetSentence } =
        usePlayerStore();

    useEffect(() => {
        if (sentence) {
            setTargetSentence(sentence);
        }
    }, [sentence, setTargetSentence]);

    useEffect(() => {
        const roundInterval = setInterval(() => {
            if (!isGameActive) {
                startNewRound();
                resetStats();
            }
        }, 70000);

        return () => clearInterval(roundInterval);
    }, [isGameActive, startNewRound, resetStats]);

    useEffect(() => {
        if (!isGameActive) return;

        const timer = setInterval(updateTimer, 1000);
        return () => clearInterval(timer);
    }, [isGameActive, updateTimer]);

    const handleInputChange = useCallback(
        (value: string) => {
            if (!isGameActive) return;

            if (value.length === 1 && userInput.length === 0) {
                startTyping();
            }

            setUserInput(value);

            if (value.length >= sentence.length) {
                endRound();
            }
        },
        [isGameActive, userInput.length, startTyping, setUserInput, sentence, endRound]
    );

    const handleStartNewRound = useCallback(() => {
        startNewRound();
        resetStats();
    }, [startNewRound, resetStats]);

    const renderSentence = useCallback(() => {
        const wordInfos = analyzeSentence(sentence, userInput);

        return wordInfos.map(wordInfo => (
            <span
                key={wordInfo.wordIndex}
                className={getWordClassName(wordInfo, gameAreaStyles.words)}
            >
                {wordInfo.word}
            </span>
        ));
    }, [sentence, userInput]);

    const sentenceElement = useMemo(() => renderSentence(), [renderSentence]);

    return (
        <div>
            <div>
                <Timer timeLeft={timeLeft} />
            </div>
            <div>
                <PlayerStats wpm={wpm} accuracy={accuracy} />
            </div>

            <div>
                <div>Write this text:</div>
                <div>{sentenceElement}</div>
            </div>

            <div>
                <Input
                    value={userInput}
                    onChange={handleInputChange}
                    placeholder="Start typing..."
                    disabled={!isGameActive}
                />
            </div>
            {!isGameActive && (
                <div>
                    <Button onClick={handleStartNewRound}>Start New Round</Button>
                </div>
            )}
        </div>
    );
};

export default GameArea;
