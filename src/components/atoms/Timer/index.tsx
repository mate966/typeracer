import React from 'react';
import { TimerProps } from './types';
import { timerStyles } from './styles';

const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
    const getTimeClass = () => {
        if (timeLeft <= 10) return timerStyles.danger;
        if (timeLeft <= 30) return timerStyles.warning;
        return timerStyles.normal;
    };

    return (
        <div className={timerStyles.container}>
            <div className={`${timerStyles.time} ${getTimeClass()}`}>{timeLeft}s</div>
        </div>
    );
};

export default Timer;
