import React from 'react';
import { PlayerStatsProps } from './types';
import { playerStatsStyles } from './styles';

const PlayerStats: React.FC<PlayerStatsProps> = ({ wpm, accuracy }) => {
    return (
        <div className={playerStatsStyles.container}>
            <div className={playerStatsStyles.stat}>
                <div className={playerStatsStyles.label}>WPM</div>
                <div className={`${playerStatsStyles.value} ${playerStatsStyles.wpm}`}>{wpm}</div>
            </div>
            <div className={playerStatsStyles.stat}>
                <div className={playerStatsStyles.label}>Accuracy</div>
                <div className={`${playerStatsStyles.value} ${playerStatsStyles.accuracy}`}>
                    {Math.round(accuracy * 100)}%
                </div>
            </div>
        </div>
    );
};

export default PlayerStats;
