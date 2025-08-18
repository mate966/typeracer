import React from 'react';
import Timer from '@/components/atoms/Timer/Timer';
import PlayerStats from '@/components/molecules/PlayerStats/PlayerStats';
import Input from '@/components/atoms/Input/Input';
import Button from '@/components/atoms/Button/Button';

const GameArea: React.FC = () => {
    return (
        <div>
            <Timer />
            <PlayerStats />
            <Input />
            <Button />
        </div>
    );
};

export default GameArea;
