export const gameAreaStyles = {
    container: 'bg-white rounded-xl shadow-lg p-8',
    header: 'text-center mb-6',
    title: 'text-2xl font-bold text-gray-900 mb-2',
    subtitle: 'text-gray-600',
    timerSection: 'mb-6',
    statsSection: 'mb-8',
    sentenceSection: 'mb-8',
    sentenceTitle: 'text-lg font-medium text-gray-700 mb-4',
    sentenceText: 'font-mono text-lg leading-relaxed p-4 bg-gray-50 rounded-lg border',
    inputSection: 'mb-6',
    buttonSection: 'text-center',
    words: {
        default: 'text-gray-400 mr-2',
        correct: 'text-green-600 mr-2',
        incorrect: 'text-red-600 mr-2',
        current: 'text-blue-600 underline mr-2',
    },
} as const;
