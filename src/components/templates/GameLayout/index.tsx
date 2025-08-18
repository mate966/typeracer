import React from 'react';
import GameArea from '@/components/organisms/GameArea';
import PlayerTable from '@/components/organisms/PlayerTable';
import { useGameStore } from '@/store/GameStore';
import { gameLayoutStyles } from './styles';

const GameLayout: React.FC = () => {
    const { players } = useGameStore();

    return (
        <div className={gameLayoutStyles.container}>
            <div className={gameLayoutStyles.content}>
                <div className={gameLayoutStyles.header}>
                    <h1 className={gameLayoutStyles.title}>Multiplayer Type Racer</h1>
                    <p className={gameLayoutStyles.subtitle}>
                        Compete with other players in real-time!
                    </p>
                </div>

                <div className={gameLayoutStyles.gameSection}>
                    <GameArea />
                </div>

                <div className={gameLayoutStyles.sidebar}>
                    <PlayerTable players={players} />
                </div>

                <div className={gameLayoutStyles.footer}>
                    <p>© 2025 Type Racer - Built with Next.js and Tailwind CSS</p>
                </div>
            </div>
        </div>
    );
};

export default GameLayout;
