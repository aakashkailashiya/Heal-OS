import { MagnifyingGlassIcon, BellIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { useNavigate } from 'react-router-dom';

export function TopHeader() {
    const { settings, updateSetting } = useSettings();
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            // Simple search routing logic
            const query = searchQuery.toLowerCase();
            if (query.includes('diet') || query.includes('meal') || query.includes('supplement')) {
                navigate('/protocol');
            } else if (query.includes('brain') || query.includes('focus') || query.includes('cognitive')) {
                navigate('/brain');
            } else if (query.includes('nutrient') || query.includes('vitamin') || query.includes('mineral')) {
                navigate('/nutrition');
            }
            setSearchQuery('');
        }
    };

    return (
        <div className="h-16 border-b border-white/10 bg-blueprint-bg/95 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
            {/* Search */}
            <div className="flex-1 max-w-md">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-2 border border-white/10 focus-within:ring-2 ring-blueprint-primary/50 transition-all">
                    <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search protocols, nutrients, exercises..."
                        className="bg-transparent border-none outline-none text-white w-full placeholder-gray-500 text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                        aria-label="Search"
                    />
                    <kbd className="hidden md:block px-2 py-1 rounded bg-white/5 text-xs text-gray-500 border border-white/10">⌘K</kbd>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => updateSetting('darkMode', !settings.darkMode)}
                    className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                    aria-label="Toggle dark mode"
                >
                    {settings.darkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                </button>

                <button
                    className="relative p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                    aria-label="Notifications"
                >
                    <BellIcon className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="w-px h-6 bg-white/10"></div>

                <div className="flex items-center gap-3">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-white">Bryan Johnson</p>
                        <p className="text-xs text-gray-500">Pro Plan</p>
                    </div>
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Bryan"
                        alt="User"
                        className="w-10 h-10 rounded-full border-2 border-blueprint-primary/50"
                    />
                </div>
            </div>
        </div>
    );
}
