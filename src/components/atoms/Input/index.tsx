import React from 'react';
import { InputProps } from './types';
import { inputStyles } from './styles';

const Input: React.FC<InputProps> = ({
    value,
    onChange,
    placeholder,
    disabled,
    variant = 'default',
}) => {
    const baseClass = inputStyles.base;
    const variantClass = inputStyles[variant as keyof typeof inputStyles];
    const disabledClass = disabled ? inputStyles.disabled : '';

    return (
        <input
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={`${baseClass} ${variantClass} ${disabledClass}`}
        />
    );
};

export default Input;
