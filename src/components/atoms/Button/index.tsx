import React from 'react';
import { ButtonProps } from './types';

const Button: React.FC<ButtonProps> = React.memo(({ children, onClick, disabled = false }) => {
    return (
        <button onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
});

export default Button;
