import { GlassPanel } from '../components/ui/GlassPanel';
import { QuickActionCard } from '../components/ui/QuickActionCard';
import AIInsights from '../components/ui/AIInsights';

import { ArrowUpIcon, BoltIcon, FireIcon, HeartIcon, BookOpenIcon, BeakerIcon, ChartBarIcon, Cog6ToothIcon } from '@heroicons/react/24/solid';

const stats = [
    { name: 'Biological Age', value: '5.1 yrs', change: 'younger', icon: HeartIcon, color: 'text-red-500', description: 'vs chronological age' },
    { name: 'Protocol Adherence', value: '98.2%', change: '+2.1%', icon: BoltIcon, color: 'text-green-400', description: 'daily average' },
    { name: 'Blueprint Streak', value: '847 Days', change: 'Active', icon: FireIcon, color: 'text-orange-500', description: 'consecutive days' },
];

const quickActions = [
    { title: 'Blueprint Protocol', description: 'Complete daily diet, supplements & exercise plan', icon: BookOpenIcon, to: '/protocol', color: 'blue' },
    { title: 'Brain Coach', description: 'Cognitive performance & energy optimization', icon: BoltIcon, to: '/brain', color: 'purple' },
    { title: 'Indian Diet', description: 'Affordable Blueprint nutrition with Indian foods', icon: BeakerIcon, to: '/indian-diet', color: 'orange' },
    { title: 'Blueprint Tools', description: 'Calculators, trackers & actionable insights', icon: ChartBarIcon, to: '/tools', color: 'green' },
];

export default function Dashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-gray-400 bg-clip-text text-transparent mb-2">
                        Morning, Bryan.
                    </h1>
                    <p className="text-gray-400">Your protocol adherence is at <span className="text-green-400 font-bold">98%</span> today.</p>
                </div>
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-sm text-green-400 font-medium">All Systems Optimal</span>
                </div>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <GlassPanel key={stat.name} className="p-6 relative overflow-hidden" hover>
                        <div className="absolute right-0 top-0 p-4 opacity-10">
                            <stat.icon className="w-24 h-24" />
                        </div>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className="flex items-center text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                                <ArrowUpIcon className="w-3 h-3 mr-1" />
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-gray-400 text-sm font-medium">{stat.name}</h3>
                        <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                    </GlassPanel>
                ))}
            </div>

            {/* Quick Access */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Quick Access</h2>
                    <span className="text-sm text-gray-500">Jump to any section</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                        <QuickActionCard key={action.title} {...action} />
                    ))}
                </div>
            </div>

            {/* Cost Comparison */}
            <GlassPanel className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Diet Cost Comparison</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <h3 className="font-bold text-red-400">Blueprint Original</h3>
                        <p className="text-2xl font-bold text-white mt-2">₹5,900/day</p>
                        <p className="text-sm text-gray-400">Premium ingredients</p>
                    </div>
                    <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <h3 className="font-bold text-green-400">Indian Alternative</h3>
                        <p className="text-2xl font-bold text-white mt-2">₹1,040/day</p>
                        <p className="text-sm text-gray-400">Same nutrition, local foods</p>
                    </div>
                    <div className="text-center p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <h3 className="font-bold text-blue-400">Annual Savings</h3>
                        <p className="text-2xl font-bold text-white mt-2">₹17.5L</p>
                        <p className="text-sm text-gray-400">82% cost reduction</p>
                    </div>
                </div>
            </GlassPanel>

            {/* Today's Schedule & Weekly Progress */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <GlassPanel className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-white">Today's Schedule</h3>
                        <ChartBarIcon className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="space-y-3">
                        {[
                            { time: '07:00 AM', task: 'Green Giant Supplement', type: 'Nutrition', status: 'completed' },
                            { time: '08:00 AM', task: 'Super Veggie Meal', type: 'Meal', status: 'completed' },
                            { time: '09:00 AM', task: 'Deep Work Block', type: 'Brain', status: 'active' },
                            { time: '11:00 AM', task: 'Nutty Pudding', type: 'Meal', status: 'pending' },
                            { time: '02:00 PM', task: 'HIIT Training', type: 'Exercise', status: 'pending' },
                        ].map((item, i) => (
                            <div key={i} className={`flex items-center p-3 rounded-xl transition-all ${item.status === 'completed' ? 'bg-green-500/10 border border-green-500/20' :
                                    item.status === 'active' ? 'bg-blueprint-primary/10 border border-blueprint-primary/30 shadow-[0_0_10px_rgba(14,165,233,0.2)]' :
                                        'bg-white/5 border border-white/5'
                                }`}>
                                <span className="text-sm font-mono text-blueprint-primary w-20">{item.time}</span>
                                <div className="flex-1">
                                    <p className={`text-sm font-medium ${item.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                                        {item.task}
                                    </p>
                                    <p className="text-xs text-gray-500">{item.type}</p>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${item.status === 'completed' ? 'bg-green-500 border-green-500' :
                                        item.status === 'active' ? 'border-blueprint-primary' :
                                            'border-gray-600'
                                    }`}>
                                    {item.status === 'completed' && <span className="text-white text-xs">✓</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassPanel>

                <GlassPanel className="p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Weekly Progress</h3>
                    <div className="space-y-4">
                        {[
                            { label: 'Protocol Adherence', value: 98, color: 'bg-green-500' },
                            { label: 'Sleep Quality', value: 85, color: 'bg-blue-500' },
                            { label: 'Exercise Intensity', value: 92, color: 'bg-orange-500' },
                            { label: 'Supplement Timing', value: 100, color: 'bg-purple-500' },
                        ].map((metric, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-gray-300">{metric.label}</span>
                                    <span className="text-sm font-bold text-white">{metric.value}%</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${metric.color} rounded-full transition-all duration-500`}
                                        style={{ width: `${metric.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <p className="text-sm text-blue-200">
                            🎯 <strong>On Track:</strong> You're 2% above your weekly target!
                        </p>
                    </div>
                </GlassPanel>
            </div>

            {/* AI Insights */}
            <GlassPanel className="p-6">
                <AIInsights />
            </GlassPanel>
        </div>
    );
}
