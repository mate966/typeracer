export const usePlayerLogic = () => {
    const getSortedPlayers = (players: any[]): any[] => {
        if (!Array.isArray(players)) {
            return [];
        }
        return [...players].sort((a, b) => b.wpm - a.wpm);
    };

    return {
        getSortedPlayers,
    };
};
