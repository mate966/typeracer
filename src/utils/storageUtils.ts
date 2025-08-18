import { STORAGE_KEY, STORAGE_EXPIRY_MS } from './gameConstants';

export const loadFromStorage = () => {
    if (typeof window === 'undefined') return null;

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed.timestamp && Date.now() - parsed.timestamp < STORAGE_EXPIRY_MS) {
                return parsed.data;
            }
        }
    } catch {
        console.error('Error loading from storage');
    }
    return null;
};

export const saveToStorage = (state: any) => {
    if (typeof window === 'undefined') return;

    try {
        const dataToStore = {
            data: state,
            timestamp: Date.now(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
    } catch {
        console.error('Error saving to storage');
    }
};

export const initializeStorageSync = (setState: (state: any) => void) => {
    if (typeof window === 'undefined') return;

    const storedState = loadFromStorage();
    if (storedState) {
        setState(storedState);
    }

    window.addEventListener('storage', e => {
        if (e.key === STORAGE_KEY && e.newValue) {
            try {
                const parsed = JSON.parse(e.newValue);
                if (parsed.timestamp && Date.now() - parsed.timestamp < STORAGE_EXPIRY_MS) {
                    setState(parsed.data);
                }
            } catch {
                console.error('Error syncing storage');
            }
        }
    });
};
