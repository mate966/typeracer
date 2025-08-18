import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat();

export default [
    ...compat.extends('next/core-web-vitals'),
    {
        rules: {
            'no-unused-vars': 'warn',
            'no-console': 'warn',
            'prefer-const': 'warn',
            'react/display-name': 'off',
        },
    },
];
