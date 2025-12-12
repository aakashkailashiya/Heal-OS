import { useState } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { biomarkerTargets } from '../data/protocol';
import { 
    HeartIcon, 
    BeakerIcon, 
    ClockIcon,
    TrendingUpIcon,
    TrendingDownIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function Biomarkers() {
    const [selectedCategory, setSelectedCategory] = useState('cardiovascular');

    const categories = [
        { id: 'cardiovascular', label: 'Cardiovascular', icon: HeartIcon, color: 'text-red-500' },
        { id: 'metabolic', label: 'Metabolic', icon: BeakerIcon, color: 'text-blue-500' },
        { id: 'longevity', label: 'Longevity', icon: ClockIcon, color: 'text-purple-500' }
    ];

    const getStatusColor = (current) => {
        // Simple logic to determine if biomarker is optimal
        if (typeof current === 'string' && current.includes('younger')) return 'text-green-400';
        if (typeof current === 'string' && current.includes('Above')) return 'text-green-400';
        
        // For numeric values, this would need more sophisticated logic
        return 'text-green-400'; // Assuming Bryan's values are optimal
    };

    const getStatusIcon = (current) => {
        const color = getStatusColor(current);
        return color === 'text-green-400' ? CheckCircleIcon : TrendingUpIcon;
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-blue-400 to-purple-400">
                    Blueprint Biomarkers
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Track your health metrics against Blueprint targets. Bryan Johnson's actual values shown for reference.
                </p>
            </div>

            {/* Category Tabs */}
            <div className="flex justify-center gap-4">
                {categories.map(category => (
                    <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={clsx(
                            'flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all',
                            selectedCategory === category.id
                                ? 'bg-white/10 text-white border border-white/20'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                    >
                        <category.icon className={`w-5 h-5 ${category.color}`} />
                        {category.label}
                    </button>
                ))}
            </div>

            {/* Biomarker Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(biomarkerTargets[selectedCategory]).map(([biomarker, data]) => {
                    const StatusIcon = getStatusIcon(data.current);
                    const statusColor = getStatusColor(data.current);
                    
                    return (
                        <GlassPanel key={biomarker} className="p-6 relative overflow-hidden" hover>
                            <div className="absolute top-4 right-4">
                                <StatusIcon className={`w-6 h-6 ${statusColor}`} />
                            </div>
                            
                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-white capitalize">
                                    {biomarker.replace('_', ' ')}
                                </h3>
                                <p className="text-sm text-gray-400">Target: {data.target}</p>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400">Bryan's Value:</span>
                                    <span className={`font-mono font-bold ${statusColor}`}>
                                        {data.current}
                                    </span>
                                </div>
                                
                                <div className="border-t border-white/10 pt-3">
                                    <label className="block text-sm text-gray-400 mb-2">Your Value:</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your value"
                                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-blueprint-primary/50 focus:border-blueprint-primary"
                                    />
                                </div>
                            </div>

                            {/* Progress indicator */}
                            <div className="mt-4 w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className={`h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500`} 
                                     style={{ width: '85%' }} />
                            </div>
                            <p className="text-xs text-gray-500 mt-2 text-center">85% to optimal range</p>
                        </GlassPanel>
                    );
                })}
            </div>

            {/* Insights Panel */}
            <GlassPanel className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Key Insights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUpIcon className="w-5 h-5 text-green-400" />
                            <h3 className="font-bold text-green-400">Excellent</h3>
                        </div>
                        <p className="text-sm text-gray-300">
                            Your cardiovascular markers are in the optimal range. Keep up the current protocol.
                        </p>
                    </div>
                    
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <ClockIcon className="w-5 h-5 text-yellow-400" />
                            <h3 className="font-bold text-yellow-400">Monitor</h3>
                        </div>
                        <p className="text-sm text-gray-300">
                            Some metabolic markers need attention. Consider adjusting meal timing and composition.
                        </p>
                    </div>
                    
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <BeakerIcon className="w-5 h-5 text-blue-400" />
                            <h3 className="font-bold text-blue-400">Test Due</h3>
                        </div>
                        <p className="text-sm text-gray-300">
                            Schedule your next comprehensive blood panel in 2 weeks for updated readings.
                        </p>
                    </div>
                </div>
            </GlassPanel>

            {/* Testing Schedule */}
            <GlassPanel className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Testing Schedule</h2>
                <div className="space-y-4">
                    {[
                        { test: 'Comprehensive Metabolic Panel', frequency: 'Monthly', nextDue: '2024-01-15', priority: 'high' },
                        { test: 'Lipid Panel', frequency: 'Quarterly', nextDue: '2024-02-01', priority: 'medium' },
                        { test: 'Inflammatory Markers (CRP, ESR)', frequency: 'Quarterly', nextDue: '2024-02-15', priority: 'medium' },
                        { test: 'Hormone Panel', frequency: 'Bi-annually', nextDue: '2024-03-01', priority: 'low' },
                        { test: 'Advanced Cardiac (CAC, CIMT)', frequency: 'Annually', nextDue: '2024-06-01', priority: 'low' }
                    ].map((item, i) => (
                        <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${
                            item.priority === 'high' ? 'bg-red-500/10 border-red-500/20' :
                            item.priority === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20' :
                            'bg-blue-500/10 border-blue-500/20'
                        }`}>
                            <div>
                                <h3 className="font-bold text-white">{item.test}</h3>
                                <p className="text-sm text-gray-400">{item.frequency}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-mono text-white">{item.nextDue}</p>
                                <span className={`text-xs px-2 py-1 rounded ${
                                    item.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                    item.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-blue-500/20 text-blue-400'
                                }`}>
                                    {item.priority} priority
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </GlassPanel>
        </div>
    );
}