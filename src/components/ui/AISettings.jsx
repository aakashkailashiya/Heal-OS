import { useState } from 'react';
import { useAI } from '../../context/AIContext';
import { 
    CpuChipIcon,
    CheckCircleIcon,
    ExclamationTriangleIcon,
    ArrowPathIcon,
    Cog6ToothIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function AISettings() {
    const {
        isConnected,

        apiEndpoint,
        setApiEndpoint,
        selectedModel,
        setSelectedModel,
        availableModels,
        checkConnection
    } = useAI();

    const [isChecking, setIsChecking] = useState(false);
    const [tempEndpoint, setTempEndpoint] = useState(apiEndpoint);

    const handleCheckConnection = async () => {
        setIsChecking(true);
        await checkConnection();
        setIsChecking(false);
    };

    const handleEndpointChange = () => {
        setApiEndpoint(tempEndpoint);
    };

    const recommendedModels = [
        "llama-3.2-3b-instruct",
        "phi-3.5-mini-instruct", 
        "qwen2.5-3b-instruct",
        "gemma-2-2b-instruct"
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <CpuChipIcon className="w-6 h-6 text-blueprint-primary" />
                <h2 className="text-2xl font-bold text-white">AI Assistant Settings</h2>
            </div>

            {/* Connection Status */}
            <div className={clsx(
                "p-4 rounded-xl border flex items-center gap-3",
                isConnected 
                    ? "bg-green-500/10 border-green-500/20" 
                    : "bg-red-500/10 border-red-500/20"
            )}>
                <div className={clsx(
                    "w-3 h-3 rounded-full",
                    isConnected ? "bg-green-400" : "bg-red-400"
                )}></div>
                <div className="flex-1">
                    <p className={clsx(
                        "font-medium",
                        isConnected ? "text-green-200" : "text-red-200"
                    )}>
                        {isConnected ? "AI Assistant Connected" : "AI Assistant Offline"}
                    </p>
                    <p className="text-sm text-gray-400">
                        {isConnected 
                            ? `Connected to LM Studio • ${availableModels.length} models available`
                            : "Start LM Studio and load a model to enable AI features"
                        }
                    </p>
                </div>
                <button
                    onClick={handleCheckConnection}
                    disabled={isChecking}
                    className="px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-colors disabled:opacity-50"
                >
                    <ArrowPathIcon className={clsx("w-4 h-4", isChecking && "animate-spin")} />
                </button>
            </div>

            {/* API Endpoint Configuration */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">LM Studio Configuration</h3>
                
                <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            API Endpoint
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={tempEndpoint}
                                onChange={(e) => setTempEndpoint(e.target.value)}
                                placeholder="http://localhost:1234/v1"
                                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-blueprint-primary/50 focus:border-blueprint-primary"
                            />
                            <button
                                onClick={handleEndpointChange}
                                className="px-4 py-2 bg-blueprint-primary hover:bg-blueprint-primary/90 rounded-lg text-white transition-colors"
                            >
                                Update
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            Default LM Studio endpoint. Change if using custom port.
                        </p>
                    </div>

                    {/* Model Selection */}
                    {isConnected && availableModels.length > 0 && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Selected Model
                            </label>
                            <select
                                value={selectedModel}
                                onChange={(e) => setSelectedModel(e.target.value)}
                                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-blueprint-primary/50"
                            >
                                {availableModels.map((model) => (
                                    <option key={model.id} value={model.id} className="bg-blueprint-card">
                                        {model.id}
                                    </option>
                                ))}
                            </select>
                            <p className="text-xs text-gray-500 mt-1">
                                Currently loaded model in LM Studio
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Setup Instructions */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Setup Instructions</h3>
                
                <div className="space-y-3">
                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <h4 className="font-medium text-white mb-2">1. Install LM Studio</h4>
                        <p className="text-sm text-gray-400 mb-2">
                            Download from <a href="https://lmstudio.ai" target="_blank" rel="noopener noreferrer" className="text-blueprint-primary hover:underline">lmstudio.ai</a>
                        </p>
                    </div>

                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <h4 className="font-medium text-white mb-2">2. Download a Model</h4>
                        <p className="text-sm text-gray-400 mb-2">Recommended lightweight models for Blueprint coaching:</p>
                        <div className="space-y-1">
                            {recommendedModels.map((model) => (
                                <div key={model} className="flex items-center gap-2">
                                    <CheckCircleIcon className="w-3 h-3 text-green-400" />
                                    <span className="text-xs font-mono text-gray-300">{model}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <h4 className="font-medium text-white mb-2">3. Start Local Server</h4>
                        <p className="text-sm text-gray-400">
                            Load a model and start the local server in LM Studio. The AI assistant will automatically connect.
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Features Overview */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">AI Features</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Cog6ToothIcon className="w-4 h-4 text-blue-400" />
                            <h4 className="font-medium text-white">Brain Coach</h4>
                        </div>
                        <p className="text-sm text-gray-400">
                            Cognitive optimization, sleep advice, and neural performance coaching
                        </p>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Cog6ToothIcon className="w-4 h-4 text-green-400" />
                            <h4 className="font-medium text-white">Nutrition Coach</h4>
                        </div>
                        <p className="text-sm text-gray-400">
                            Meal optimization, supplement timing, and Indian diet alternatives
                        </p>
                    </div>

                    <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Cog6ToothIcon className="w-4 h-4 text-purple-400" />
                            <h4 className="font-medium text-white">Protocol Advisor</h4>
                        </div>
                        <p className="text-sm text-gray-400">
                            Complete Blueprint implementation and biomarker optimization
                        </p>
                    </div>

                    <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Cog6ToothIcon className="w-4 h-4 text-orange-400" />
                            <h4 className="font-medium text-white">Smart Insights</h4>
                        </div>
                        <p className="text-sm text-gray-400">
                            Personalized recommendations based on your progress data
                        </p>
                    </div>
                </div>
            </div>

            {/* Privacy Notice */}
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <div className="flex items-start gap-2">
                    <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400 mt-0.5" />
                    <div>
                        <h4 className="font-medium text-yellow-200 mb-1">Privacy & Local Processing</h4>
                        <p className="text-sm text-yellow-200/80">
                            All AI processing happens locally on your device through LM Studio. 
                            No data is sent to external servers, ensuring complete privacy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}