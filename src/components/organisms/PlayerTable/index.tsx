import React, { useMemo } from 'react';
import TypedText from '../../molecules/TypedText';
import { useGameStore } from '@/store/GameStore';
import { PlayerTableProps } from './types';
import { playerTableStyles } from './styles';

const PlayerTable: React.FC<PlayerTableProps> = ({ players }) => {
    const { sentence } = useGameStore();

    const sortedPlayers = useMemo(() => {
        return [...players].sort((a, b) => b.wpm - a.wpm);
    }, [players]);

    return (
        <div className={playerTableStyles.container}>
            <div className={playerTableStyles.header}>
                <h2 className={playerTableStyles.title}>Players</h2>
            </div>
            <table className={playerTableStyles.table}>
                <thead className={playerTableStyles.tableHeader}>
                    <tr>
                        <th className={playerTableStyles.tableHeaderCell}>Player</th>
                        <th className={playerTableStyles.tableHeaderCell}>WPM</th>
                        <th className={playerTableStyles.tableHeaderCell}>Accuracy</th>
                        <th className={playerTableStyles.tableHeaderCell}>Progress</th>
                    </tr>
                </thead>
                <tbody className={playerTableStyles.tableBody}>
                    {sortedPlayers.map(player => (
                        <tr key={player.id} className={playerTableStyles.tableRow}>
                            <td
                                className={`${playerTableStyles.tableCell} ${playerTableStyles.playerName}`}
                            >
                                {player.name}
                            </td>
                            <td
                                className={`${playerTableStyles.tableCell} ${playerTableStyles.wpm}`}
                            >
                                {player.wpm}
                            </td>
                            <td
                                className={`${playerTableStyles.tableCell} ${playerTableStyles.accuracy}`}
                            >
                                {Math.round(player.accuracy * 100)}%
                            </td>
                            <td
                                className={`${playerTableStyles.tableCell} ${playerTableStyles.progress}`}
                            >
                                <TypedText userInput={player.userInput} sentence={sentence} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PlayerTable;
