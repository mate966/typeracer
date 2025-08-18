import React, { useCallback } from 'react';
import Timer from '@/components/atoms/Timer';
import PlayerStats from '@/components/molecules/PlayerStats';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import { useGameStore } from '../../../store/GameStore';
import { usePlayerStore } from '../../../store/PlayerStore';

const GameArea: React.FC = () => {
    const { isGameActive, sentence, startNewRound, endRound } = useGameStore();
    const { userInput, setUserInput, resetStats, startTyping } = usePlayerStore();

    const handleInputChange = useCallback(
        (value: string) => {
            if (!isGameActive) return;

            if (value.length === 1 && userInput.length === 0) {
                startTyping();
            }

            setUserInput(value);

            if (value.trim() === sentence.trim()) {
                endRound();
            }
        },
        [isGameActive, userInput.length, startTyping, setUserInput, sentence]
    );

    const handleStartNewRound = useCallback(() => {
        startNewRound();
        resetStats();
    }, [startNewRound, resetStats]);

    return (
        <div>
            <div>
                <Timer />
            </div>
            <div>
                <PlayerStats />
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
