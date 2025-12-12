// Local Storage utility for Heal OS
const STORAGE_KEYS = {
    SETTINGS: 'heal_os_settings',
    BRAIN_BATTERY: 'heal_os_brain_battery',
    SCHEDULE: 'heal_os_schedule',
    ACTIVE_REGIONS: 'heal_os_active_regions',
};

export const storage = {
    // Get data from localStorage
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    },

    // Save data to localStorage
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error writing to localStorage:', error);
        }
    },

    // Remove specific item
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    },

    // Clear all Heal OS data
    clearAll: () => {
        try {
            Object.values(STORAGE_KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    },

    // Export all data as JSON
    exportData: () => {
        try {
            const data = {};
            Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
                const value = localStorage.getItem(key);
                if (value) {
                    data[name] = JSON.parse(value);
                }
            });
            return data;
        } catch (error) {
            console.error('Error exporting data:', error);
            return null;
        }
    },

    // Download data as JSON file
    downloadData: () => {
        const data = storage.exportData();
        if (!data) return;

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `heal-os-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },
};

export { STORAGE_KEYS };
