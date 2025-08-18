import React from 'react';
import { ButtonProps } from './types';

const Button: React.FC<ButtonProps> = ({ children, onClick, disabled }) => {
    return (
        <button onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
};

export default Button;
