import { useState } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { protocolData } from '../data/protocol';
import { clsx } from 'clsx';

export default function Protocol() {
    const [activeTab, setActiveTab] = useState('diet');

    const tabs = [
        { id: 'diet', label: 'Diet 🥗' },
        { id: 'supplements', label: 'Supplements 💊' },
        { id: 'exercise', label: 'Exercise 💪' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex gap-4 border-b border-white/10 pb-4">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            'px-4 py-2 rounded-lg font-medium transition-all',
                            activeTab === tab.id
                                ? 'bg-blueprint-primary text-white shadow-lg shadow-blueprint-primary/25'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'diet' && (
                <div className="space-y-6 animate-in">
                    <GlassPanel className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white">{protocolData.diet.title}</h2>
                                <p className="text-sm text-gray-400 mt-1">{protocolData.diet.calories} calories • {protocolData.diet.totalCost}</p>
                            </div>
                            <div className="flex gap-4 text-sm font-mono text-gray-400">
                                <span>P: {protocolData.diet.macros.protein}</span>
                                <span>C: {protocolData.diet.macros.carbs}</span>
                                <span>F: {protocolData.diet.macros.fat}</span>
                            </div>
                        </div>

                        <div className="grid gap-6">
                            {protocolData.diet.meals.map(meal => (
                                <div key={meal.id} className="bg-white/5 rounded-xl p-5 border border-white/5 flex gap-4">
                                    <div className="w-16 h-16 rounded-lg bg-blueprint-card flex items-center justify-center text-2xl border border-white/10">
                                        {meal.id === 'green-giant' ? '🥬' : meal.id === 'super-veggie' ? '🥦' : '🥜'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-bold text-white">{meal.name}</h3>
                                                <div className="flex gap-4 text-xs text-gray-500 mt-1">
                                                    <span>{meal.calories} cal</span>
                                                    <span>{meal.cost}</span>
                                                </div>
                                            </div>
                                            <span className="text-sm text-blueprint-primary font-mono">{meal.time}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm mt-2">{meal.description}</p>
                                        {meal.biomarkers && (
                                            <div className="flex flex-wrap gap-1 mt-2">
                                                {meal.biomarkers.map(marker => (
                                                    <span key={marker} className="px-2 py-1 rounded text-xs bg-green-500/10 text-green-400 border border-green-500/20">{marker}</span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {meal.ingredients.map(ing => (
                                                <span key={ing} className="px-2 py-1 rounded bg-black/30 text-xs text-gray-300 border border-white/5">{ing}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassPanel>
                </div>
            )}

            {activeTab === 'supplements' && (
                <div className="space-y-6 animate-in">
                    <GlassPanel className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white">{protocolData.supplements.title}</h2>
                                <p className="text-sm text-gray-400 mt-1">{protocolData.supplements.count} • {protocolData.supplements.totalCost}</p>
                            </div>
                        </div>
                        
                        {Object.entries(protocolData.supplements.categories).map(([category, supplements]) => (
                            <div key={category} className="mb-8">
                                <h3 className="text-lg font-bold text-white mb-4 capitalize flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${
                                        category === 'longevity' ? 'bg-purple-500' :
                                        category === 'foundation' ? 'bg-blue-500' :
                                        category === 'performance' ? 'bg-green-500' :
                                        'bg-orange-500'
                                    }`}></span>
                                    {category} Supplements
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {supplements.map((item, i) => (
                                        <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-white">{item.name}</p>
                                                    {item.prescription && (
                                                        <span className="px-2 py-1 rounded text-xs bg-red-500/10 text-red-400 border border-red-500/20">Rx</span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">{item.purpose}</p>
                                                {item.timing && (
                                                    <p className="text-xs text-blueprint-primary mt-1">⏰ {item.timing}</p>
                                                )}
                                            </div>
                                            <span className="px-3 py-1 rounded-full bg-blueprint-primary/10 text-blueprint-primary text-xs font-mono border border-blueprint-primary/20 ml-4">
                                                {item.dose}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </GlassPanel>
                </div>
            )}

            {activeTab === 'exercise' && (
                <div className="space-y-6 animate-in">
                    <GlassPanel className="p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">{protocolData.exercise.title}</h2>
                        <div className="space-y-2">
                            {protocolData.exercise.routine.map((ex, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group">
                                    <div className="w-6 h-6 rounded-full border-2 border-gray-600 group-hover:border-blueprint-accent flex items-center justify-center">
                                        <div className="w-3 h-3 rounded-full bg-blueprint-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <span className="flex-1 text-gray-300 group-hover:text-white">{ex.name}</span>
                                    <span className="text-sm text-gray-500 font-mono">{ex.reps || ex.freq}</span>
                                </div>
                            ))}
                        </div>
                    </GlassPanel>
                </div>
            )}
        </div>
    );
}
