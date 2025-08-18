export const typedTextStyles = {
    container: 'w-full min-h-6 p-2 bg-gray-100 rounded border',
    char: {
        default: 'text-gray-400',
        correct: 'text-green-600 font-medium',
        incorrect: 'text-red-600 font-medium',
    },
} as const;
