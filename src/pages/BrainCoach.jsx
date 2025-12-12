import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { GlassPanel } from '../components/ui/GlassPanel';
import AIChat from '../components/ui/AIChat';
import { brainRegions, rechargeActivities } from '../data/brain';
import { PlayIcon, PauseIcon, BoltIcon } from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function BrainCoach() {
    const [battery, setBattery] = useState(87);
    const [isDraining, setIsDraining] = useState(false);
    const [activeRegions, setActiveRegions] = useState(['pfc']);

    useEffect(() => {
        let interval;
        if (isDraining && battery > 0) {
            interval = setInterval(() => {
                const totalDrain = activeRegions.reduce((sum, id) => {
                    const region = brainRegions.find(r => r.id === id);
                    return sum + (region ? region.drainRate : 0);
                }, 0);

                setBattery(prev => Math.max(0, prev - (totalDrain * 0.1))); // 0.1 multiplier for slower drain
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isDraining, activeRegions, battery]);

const toggleRegion = (id) => {
    setActiveRegions(prev =>
        prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
};

const recharge = (amount) => {
    setBattery(prev => Math.min(100, prev + amount));
};

return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Visual & Controls */}
        <div className="space-y-8">
            <GlassPanel className="p-8 flex flex-col items-center justify-center min-h-[400px]">
                <div className="relative w-64 h-64 flex items-center justify-center">
                    {/* Circular Progress (SVG) */}
                    <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#1f2937" strokeWidth="8" />
                        <motion.circle
                            cx="50" cy="50" r="45"
                            fill="none"
                            stroke={battery > 50 ? '#4ade80' : battery > 20 ? '#facc15' : '#ef4444'}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray="283"
                            initial={{ strokeDashoffset: 283 }}
                            animate={{ strokeDashoffset: 283 - (283 * battery / 100) }}
                            transition={{ duration: 0.5 }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-bold text-white">{Math.round(battery)}%</span>
                        <span className="text-sm text-gray-400 mt-2">Brain Power</span>
                    </div>
                </div>

                <div className="flex gap-4 mt-8">
                    <button
                        onClick={() => setIsDraining(!isDraining)}
                        className={clsx(
                            "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all",
                            isDraining
                                ? "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30"
                                : "bg-blueprint-primary text-white shadow-lg shadow-blueprint-primary/25 hover:bg-blueprint-primary/90"
                        )}
                    >
                        {isDraining ? <><PauseIcon className="w-5 h-5" /> Pause Focus</> : <><PlayIcon className="w-5 h-5" /> Start Focus</>}
                    </button>
                </div>
            </GlassPanel>

            <GlassPanel className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Quick Recharge</h3>
                <div className="grid grid-cols-2 gap-3">
                    {rechargeActivities.map((act) => (
                        <button
                            key={act.name}
                            onClick={() => recharge(act.gain)}
                            className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-left hover:bg-green-500/20 transition-colors"
                        >
                            <div className="flex justify-between items-center mb-1">
                                <BoltIcon className="w-4 h-4 text-green-400" />
                                <span className="text-xs font-mono text-green-400">+{act.gain}%</span>
                            </div>
                            <p className="text-sm font-medium text-white">{act.name}</p>
                            <p className="text-xs text-gray-500">{act.time}</p>
                        </button>
                    ))}
                </div>
            </GlassPanel>
        </div>

        {/* Middle Column: Active Regions */}
        <GlassPanel className="p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Active Neural Regions</h2>
            <div className="space-y-4">
                {brainRegions.map(region => {
                    const isActive = activeRegions.includes(region.id);
                    return (
                        <div
                            key={region.id}
                            onClick={() => toggleRegion(region.id)}
                            className={clsx(
                                "p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden",
                                isActive
                                    ? "bg-blueprint-primary/10 border-blueprint-primary text-white shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                                    : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10"
                            )}
                        >
                            <div className="flex items-center gap-4 relative z-10">
                                <span className="text-2xl">{region.icon}</span>
                                <div className="flex-1">
                                    <h3 className="font-bold">{region.name}</h3>
                                    <p className="text-xs opacity-70">{region.function}</p>
                                </div>
                                <div className="text-right">
                                    <p className={clsx("font-mono text-sm", isActive ? "text-red-400" : "text-gray-600")}>
                                        -{region.drainRate}% /s
                                    </p>
                                </div>
                            </div>
                            {isActive && (
                                <motion.div
                                    layoutId={`glow-${region.id}`}
                                    className="absolute inset-0 bg-gradient-to-r from-blueprint-primary/0 via-blueprint-primary/10 to-blueprint-primary/0"
                                    initial={{ x: '-100%' }}
                                    animate={{ x: '100%' }}
                                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                />
                            )}
                        </div>
                    )
                })}
            </div>

            <div className="mt-8 p-4 bg-yellow-400/10 border border-yellow-400/20 rounded-xl">
                <p className="text-sm text-yellow-200">
                    ⚡ <strong>Tip:</strong> Toggle regions based on your current task. Multitasking drains battery 2x faster due to context switching costs.
                </p>
            </div>
        </GlassPanel>

        {/* Right Column: AI Brain Coach */}
        <GlassPanel className="p-0 h-[600px]">
            <AIChat
                systemPrompt={`You are an AI Brain Coach specializing in cognitive optimization and mental performance. 

Current user context:
- Brain battery level: ${battery}%
- Active regions: ${activeRegions.map(id => brainRegions.find(r => r.id === id)?.name).join(', ')}
- Focus mode: ${isDraining ? 'Active' : 'Paused'}

Provide personalized advice on:
- Cognitive load management
- Focus techniques and strategies
- Brain recharge activities
- Optimal work-rest cycles
- Neuroscience-backed productivity tips
- Mental fatigue prevention

Keep responses concise, actionable, and scientifically grounded. Use the current brain state to give contextual advice.`}
                placeholder="Ask about focus, productivity, or brain optimization..."
                className="h-full"
            />
        </GlassPanel>
    </div>
);
}
