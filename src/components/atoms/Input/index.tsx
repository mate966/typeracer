import React from 'react';
import { InputProps } from './types';

const Input: React.FC<InputProps> = ({ value, onChange, placeholder, disabled }) => {
    return (
        <input
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
        />
    );
};

export default Input;
