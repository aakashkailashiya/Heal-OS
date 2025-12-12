import { createContext, useContext, useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        const saved = storage.get(STORAGE_KEYS.SETTINGS);
        return saved || {
            darkMode: true,
            animations: true,
            supplementReminders: true,
            mealAlerts: false,
        };
    });

    // Save to localStorage whenever settings change
    useEffect(() => {
        storage.set(STORAGE_KEYS.SETTINGS, settings);
    }, [settings]);

    const updateSetting = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const resetSettings = () => {
        storage.remove(STORAGE_KEYS.SETTINGS);
        setSettings({
            darkMode: true,
            animations: true,
            supplementReminders: true,
            mealAlerts: false,
        });
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
            {children}
        </SettingsContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within SettingsProvider');
    }
    return context;
}
