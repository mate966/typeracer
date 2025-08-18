import React from 'react';
import GameArea from '@/components/organisms/GameArea/GameArea';
import PlayerTable from '@/components/organisms/PlayerTable/PlayerTable';

const GameLayout: React.FC = () => {
    return (
        <div>
            <div>
                <div>
                    <GameArea />
                </div>

                <div>
                    <PlayerTable />
                </div>
            </div>
        </div>
    );
};

export default GameLayout;
