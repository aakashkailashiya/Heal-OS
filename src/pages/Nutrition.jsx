import { useState } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { nutrients, synergyPairs } from '../data/nutrition';
import { MagnifyingGlassIcon, SparklesIcon } from '@heroicons/react/24/solid';

export default function Nutrition() {
    const [search, setSearch] = useState('');

    const filteredNutrients = nutrients.filter(n =>
        n.name.toLowerCase().includes(search.toLowerCase()) ||
        n.role.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Hero / Factory Concept */}
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blueprint-accent">
                    Nutrient Synergy Engine
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Your body is a factory. Raw materials (nutrients) need the right workers (synergists) to process them efficiently.
                    Don't let your expensive supplements go to waste.
                </p>
            </div>

            {/* Top Synergies */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {synergyPairs.map((pair, i) => (
                    <GlassPanel key={i} className="p-4 bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20" hover>
                        <div className="flex items-start gap-3">
                            <SparklesIcon className="w-6 h-6 text-green-400 flex-shrink-0" />
                            <div>
                                <h3 className="font-bold text-white text-sm">{pair.pair}</h3>
                                <p className="text-xs text-green-200/70 mt-1">{pair.benefit}</p>
                            </div>
                        </div>
                    </GlassPanel>
                ))}
            </div>

            {/* Search & Database */}
            <GlassPanel className="p-6">
                <div className="flex items-center gap-4 bg-white/5 rounded-xl p-3 border border-white/10 mb-6 focus-within:ring-2 ring-blueprint-primary/50 transition-all">
                    <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for 'Iron', 'Sleep', 'Immunity'..."
                        className="bg-transparent border-none outline-none text-white w-full placeholder-gray-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="grid gap-4">
                    {filteredNutrients.map(nutrient => (
                        <div key={nutrient.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            {/* Name & Role */}
                            <div className="md:col-span-3">
                                <h3 className="text-xl font-bold text-white">{nutrient.name}</h3>
                                <span className="inline-block mt-2 px-2 py-1 rounded text-xs font-mono bg-blueprint-primary/20 text-blueprint-primary">
                                    {nutrient.role}
                                </span>
                            </div>

                            {/* Sources */}
                            <div className="md:col-span-3">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Sources</p>
                                <div className="flex flex-wrap gap-2">
                                    {nutrient.sources.map(s => <span key={s} className="text-sm text-gray-300 bg-black/20 px-2 py-1 rounded">{s}</span>)}
                                </div>
                            </div>

                            {/* Synergy */}
                            <div className="md:col-span-3">
                                <p className="text-xs text-green-500 uppercase font-bold mb-1">Pair With (Synergy)</p>
                                <ul className="text-sm text-gray-300 space-y-1">
                                    {nutrient.synergy.map(s => <li key={s} className="flex items-center gap-2">✅ {s}</li>)}
                                </ul>
                            </div>

                            {/* Antagonist */}
                            <div className="md:col-span-3">
                                <p className="text-xs text-red-500 uppercase font-bold mb-1">Avoid With (Antagonist)</p>
                                {nutrient.antagonist.length > 0 ? (
                                    <ul className="text-sm text-gray-300 space-y-1">
                                        {nutrient.antagonist.map(s => <li key={s} className="flex items-center gap-2">❌ {s}</li>)}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-gray-600 italic">None major</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </GlassPanel>
        </div>
    );
}
