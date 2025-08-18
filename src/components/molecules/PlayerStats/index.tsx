import React from 'react';
import { PlayerStatsProps } from './types';

const PlayerStats: React.FC<PlayerStatsProps> = ({ wpm, accuracy }) => {
    return (
        <div>
            <div>
                <span>WPM</span>
                <span>{wpm}</span>
            </div>
            <div>
                <span>Accuracy</span>
                <span>{Math.round(accuracy * 100)}%</span>
            </div>
        </div>
    );
};

export default PlayerStats;
