import React from 'react';
import { InputProps } from './types';

const Input: React.FC<InputProps> = React.memo(
    ({ value, onChange, placeholder = '', disabled = false }) => {
        return (
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
            />
        );
    }
);

export default Input;
