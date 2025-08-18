export const playerTableStyles = {
    container: 'bg-white rounded-lg shadow-md overflow-hidden',
    header: 'bg-gray-50 px-6 py-4 border-b border-gray-200',
    title: 'text-lg font-semibold text-gray-900',
    table: 'min-w-full divide-y divide-gray-200',
    tableHeader: 'bg-gray-50',
    tableHeaderCell:
        'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
    tableBody: 'bg-white divide-y divide-gray-200',
    tableRow: 'hover:bg-gray-50 transition-colors duration-150',
    tableCell: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900',
    playerName: 'font-medium text-gray-900',
    wpm: 'text-blue-600 font-semibold',
    accuracy: 'text-green-600 font-semibold',
    progress: 'text-gray-600',
} as const;
