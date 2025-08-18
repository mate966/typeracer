import React from 'react';
import GameArea from '@/components/organisms/GameArea';
import PlayerTable from '@/components/organisms/PlayerTable';
import { useGameStore } from '@/store/GameStore';

const GameLayout: React.FC = () => {
    const { players } = useGameStore();

    return (
        <div>
            <div>
                <div>
                    <GameArea />
                </div>

                <div>
                    <PlayerTable players={players} />
                </div>
            </div>
        </div>
    );
};

export default GameLayout;
