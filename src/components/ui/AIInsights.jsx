import { useState, useEffect, useCallback } from 'react';
import { useAI } from '../../context/AIContext';
import { 
    SparklesIcon, 
    ExclamationTriangleIcon,
    ArrowPathIcon,
    LightBulbIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function AIInsights() {
    const { isConnected, generateInsights } = useAI();
    const [insights, setInsights] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);

    // Mock user data for insights generation
    const getUserData = () => ({
        biologicalAge: "5.1 years younger",
        protocolAdherence: "98.2%",
        streak: "847 days",
        recentBiomarkers: {
            restingHR: 49,
            vo2Max: 57.8,
            hba1c: 4.9
        },
        currentFocus: "cognitive optimization",
        lastMeal: "Golden Khichdi",
        sleepScore: 87
    });

    const fetchInsights = useCallback(async () => {
        if (!isConnected) return;
        
        setIsLoading(true);
        try {
            const userData = getUserData();
            const response = await generateInsights(userData);
            
            // Parse the response into individual insights
            const insightLines = response.split('\n').filter(line => 
                line.trim() && (line.includes('1.') || line.includes('2.') || line.includes('3.'))
            );
            
            const parsedInsights = insightLines.map((line, index) => ({
                id: index,
                text: line.replace(/^\d+\.\s*/, '').trim(),
                type: index === 0 ? 'performance' : index === 1 ? 'recommendation' : 'optimization',
                icon: index === 0 ? '📊' : index === 1 ? '💡' : '🎯'
            }));

            setInsights(parsedInsights.length > 0 ? parsedInsights : [
                {
                    id: 0,
                    text: "Your protocol adherence is excellent at 98.2%. Consider tracking HRV for deeper sleep optimization.",
                    type: 'performance',
                    icon: '📊'
                },
                {
                    id: 1,
                    text: "Try the Indian diet alternatives to reduce costs by 82% while maintaining nutritional targets.",
                    type: 'recommendation', 
                    icon: '💡'
                },
                {
                    id: 2,
                    text: "Your biological age advantage could improve further with targeted supplement timing optimization.",
                    type: 'optimization',
                    icon: '🎯'
                }
            ]);
            
            setLastUpdated(new Date());
        } catch (error) {
            console.error('Failed to generate insights:', error);
            setInsights([
                {
                    id: 0,
                    text: "Unable to generate personalized insights. Please check AI connection.",
                    type: 'error',
                    icon: '⚠️'
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    }, [isConnected, generateInsights]);

    useEffect(() => {
        fetchInsights();
        // Auto-refresh insights every 5 minutes if connected
        const interval = setInterval(() => {
            if (isConnected) fetchInsights();
        }, 300000);
        
        return () => clearInterval(interval);
    }, [fetchInsights]);

    const getInsightColor = (type) => {
        switch (type) {
            case 'performance': return 'border-blue-500/20 bg-blue-500/10';
            case 'recommendation': return 'border-green-500/20 bg-green-500/10';
            case 'optimization': return 'border-purple-500/20 bg-purple-500/10';
            case 'error': return 'border-red-500/20 bg-red-500/10';
            default: return 'border-white/10 bg-white/5';
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-blueprint-primary" />
                    <h3 className="text-lg font-bold text-white">AI Insights</h3>
                    <div className={clsx(
                        "w-2 h-2 rounded-full",
                        isConnected ? "bg-green-400" : "bg-red-400"
                    )}></div>
                </div>
                
                <button
                    onClick={fetchInsights}
                    disabled={isLoading || !isConnected}
                    className="flex items-center gap-1 px-3 py-1 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ArrowPathIcon className={clsx("w-3 h-3", isLoading && "animate-spin")} />
                    Refresh
                </button>
            </div>

            {!isConnected && (
                <div className="flex items-center gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-yellow-200">
                        AI insights unavailable. Start LM Studio to enable personalized recommendations.
                    </span>
                </div>
            )}

            <div className="space-y-3">
                {isLoading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl animate-pulse">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-white/10 rounded"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-white/10 rounded w-3/4"></div>
                                        <div className="h-3 bg-white/10 rounded w-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    insights.map((insight) => (
                        <div
                            key={insight.id}
                            className={clsx(
                                "p-4 rounded-xl border transition-all hover:scale-[1.02]",
                                getInsightColor(insight.type)
                            )}
                        >
                            <div className="flex items-start gap-3">
                                <span className="text-lg flex-shrink-0">{insight.icon}</span>
                                <div className="flex-1">
                                    <p className="text-sm text-gray-100 leading-relaxed">
                                        {insight.text}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <LightBulbIcon className="w-3 h-3 text-gray-500" />
                                        <span className="text-xs text-gray-500 capitalize">
                                            {insight.type === 'error' ? 'System Notice' : `${insight.type} Insight`}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {lastUpdated && (
                <p className="text-xs text-gray-500 text-center">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
            )}
        </div>
    );
}