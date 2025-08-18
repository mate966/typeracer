export interface PlayerTableProps {
    players: {
        id: string;
        name: string;
        wpm: number;
        accuracy: number;
        userInput: string;
    }[];
}
