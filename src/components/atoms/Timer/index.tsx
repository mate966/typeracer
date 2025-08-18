import React from 'react';
import { TimerProps } from './types';

const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formatTime = (value: number) => value.toString().padStart(2, '0');

    return (
        <div>
            {formatTime(minutes)}:{formatTime(seconds)}
        </div>
    );
};

export default Timer;
