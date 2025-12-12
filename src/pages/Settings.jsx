import { GlassPanel } from '../components/ui/GlassPanel';
import AISettings from '../components/ui/AISettings';
import {
    BellIcon,
    MoonIcon,
    GlobeAltIcon,
    ShieldCheckIcon,
    ArrowDownTrayIcon,
    TrashIcon
} from '@heroicons/react/24/outline';
import { useSettings } from '../context/SettingsContext';
import { storage } from '../utils/storage';
import { useState } from 'react';

function Toggle({ enabled, onChange, label }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
            <span className="text-sm text-gray-300">{label}</span>
            <button
                onClick={onChange}
                className={`w-12 h-6 rounded-full relative transition-colors ${enabled ? 'bg-blueprint-primary' : 'bg-gray-600'
                    }`}
                aria-label={label}
                aria-checked={enabled}
                role="switch"
            >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${enabled ? 'right-1' : 'left-1'
                    }`}></div>
            </button>
        </div>
    );
}

export default function Settings() {
    const { settings, updateSetting } = useSettings();
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleExport = () => {
        storage.downloadData();
    };

    const handleClearData = () => {
        if (showDeleteConfirm) {
            storage.clearAll();
            window.location.reload();
        } else {
            setShowDeleteConfirm(true);
            setTimeout(() => setShowDeleteConfirm(false), 5000);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your Heal OS preferences</p>
            </div>

            {/* AI Assistant Settings - Full Width */}
            <GlassPanel className="p-6">
                <AISettings />
            </GlassPanel>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Appearance */}
                <GlassPanel className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <MoonIcon className="w-6 h-6 text-blueprint-primary" />
                        <h2 className="text-xl font-bold text-white">Appearance</h2>
                    </div>
                    <div className="space-y-4">
                        <Toggle
                            enabled={settings.darkMode}
                            onChange={() => updateSetting('darkMode', !settings.darkMode)}
                            label="Dark Mode"
                        />
                        <Toggle
                            enabled={settings.animations}
                            onChange={() => updateSetting('animations', !settings.animations)}
                            label="Animations"
                        />
                    </div>
                </GlassPanel>

                {/* Notifications */}
                <GlassPanel className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <BellIcon className="w-6 h-6 text-blueprint-primary" />
                        <h2 className="text-xl font-bold text-white">Notifications</h2>
                    </div>
                    <div className="space-y-4">
                        <Toggle
                            enabled={settings.supplementReminders}
                            onChange={() => updateSetting('supplementReminders', !settings.supplementReminders)}
                            label="Supplement Reminders"
                        />
                        <Toggle
                            enabled={settings.mealAlerts}
                            onChange={() => updateSetting('mealAlerts', !settings.mealAlerts)}
                            label="Meal Alerts"
                        />
                    </div>
                </GlassPanel>

                {/* Privacy */}
                <GlassPanel className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <ShieldCheckIcon className="w-6 h-6 text-blueprint-primary" />
                        <h2 className="text-xl font-bold text-white">Privacy & Data</h2>
                    </div>
                    <div className="space-y-3">
                        <button
                            onClick={handleExport}
                            className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                        >
                            <ArrowDownTrayIcon className="w-5 h-5 text-green-400" />
                            <div>
                                <p className="text-sm font-medium text-white">Export Data</p>
                                <p className="text-xs text-gray-500">Download all your health data</p>
                            </div>
                        </button>
                        <button
                            onClick={handleClearData}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${showDeleteConfirm
                                    ? 'bg-red-500/30 border-2 border-red-500 animate-pulse'
                                    : 'bg-red-500/10 border border-red-500/20 hover:bg-red-500/20'
                                }`}
                        >
                            <TrashIcon className="w-5 h-5 text-red-400" />
                            <div>
                                <p className="text-sm font-medium text-red-400">
                                    {showDeleteConfirm ? 'Click Again to Confirm' : 'Clear All Data'}
                                </p>
                                <p className="text-xs text-red-400/70">
                                    {showDeleteConfirm ? '⚠️ This will delete everything!' : 'This action cannot be undone'}
                                </p>
                            </div>
                        </button>
                    </div>
                </GlassPanel>

                {/* About */}
                <GlassPanel className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <GlobeAltIcon className="w-6 h-6 text-blueprint-primary" />
                        <h2 className="text-xl font-bold text-white">About</h2>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                            <span className="text-sm text-gray-400">Version</span>
                            <span className="text-sm font-mono text-white">1.0.0</span>
                        </div>
                        <div className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                            <span className="text-sm text-gray-400">Last Updated</span>
                            <span className="text-sm font-mono text-white">Dec 12, 2025</span>
                        </div>
                        <a
                            href="https://protocol.bryanjohnson.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full p-3 rounded-xl bg-blueprint-primary/10 border border-blueprint-primary/20 hover:bg-blueprint-primary/20 transition-colors text-center text-sm font-medium text-blueprint-primary"
                        >
                            Visit Protocol Website →
                        </a>
                    </div>
                </GlassPanel>
            </div>
        </div>
    );
}
