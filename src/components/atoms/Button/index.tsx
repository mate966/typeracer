import React from 'react';
import { ButtonProps } from './types';
import { buttonStyles } from './styles';

const Button: React.FC<ButtonProps> = ({ children, onClick, disabled, variant = 'primary' }) => {
    const baseClass = buttonStyles.base;
    const variantClass = buttonStyles[variant as keyof typeof buttonStyles];

    return (
        <button onClick={onClick} disabled={disabled} className={`${baseClass} ${variantClass}`}>
            {children}
        </button>
    );
};

export default Button;
