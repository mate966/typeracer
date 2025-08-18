import React, { useMemo } from 'react';
import TypedText from '../../molecules/TypedText';
import { useGameStore } from '@/store/GameStore';
import { PlayerTableProps } from './types';

const PlayerTable: React.FC<PlayerTableProps> = ({ players }) => {
    const { sentence } = useGameStore();

    const sortedPlayers = useMemo(() => {
        if (!Array.isArray(players)) {
            return [];
        }
        return [...players].sort((a, b) => b.wpm - a.wpm);
    }, [players]);

    return (
        <div>
            <div>
                <h3>Player Ranking</h3>
                <p>Number of players: {Array.isArray(players) ? players.length : 0}</p>
            </div>

            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Progress</th>
                            <th>Player Name</th>
                            <th>WPM</th>
                            <th>Accuracy</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedPlayers.map(player => {
                            return (
                                <tr key={player.id}>
                                    <td>
                                        <div>
                                            <TypedText
                                                userInput={player.userInput || ''}
                                                sentence={sentence || ''}
                                            />
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <span>{player.name}</span>
                                        </div>
                                    </td>
                                    <td>{player.wpm}</td>
                                    <td>{(player.accuracy * 100).toFixed(1)}%</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {Array.isArray(players) && players.length === 0 && <div>No players in the game</div>}
        </div>
    );
};

export default PlayerTable;
