import { useState } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { blueprintTools, dailyChecklist, costCalculator, indianCostCalculator } from '../data/blueprintTools';
import { 
    CalculatorIcon, 
    ClockIcon, 
    HeartIcon, 
    BeakerIcon,
    CheckCircleIcon,
    CurrencyDollarIcon,
    CurrencyRupeeIcon,
    ChartBarIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function Tools() {
    const [activeTab, setActiveTab] = useState('calculators');
    // const [selectedTool, setSelectedTool] = useState(null);
    const [toolInputs, setToolInputs] = useState({});
    const [toolResults, setToolResults] = useState(null);

    const tabs = [
        { id: 'calculators', label: 'Calculators', icon: CalculatorIcon },
        { id: 'checklist', label: 'Daily Checklist', icon: CheckCircleIcon },
        { id: 'costs', label: 'Cost Analysis', icon: CurrencyDollarIcon },
        { id: 'biomarkers', label: 'Biomarker Tracker', icon: ChartBarIcon }
    ];

    const handleInputChange = (toolId, inputName, value) => {
        setToolInputs(prev => ({
            ...prev,
            [toolId]: {
                ...prev[toolId],
                [inputName]: value
            }
        }));
    };

    const calculateTool = (toolId) => {
        const tool = blueprintTools[toolId];
        const inputs = toolInputs[toolId] || {};
        
        if (tool.calculate) {
            const result = tool.calculate(inputs);
            setToolResults({ [toolId]: result });
        }
    };

    const renderCalculator = (toolId, tool) => (
        <GlassPanel key={toolId} className="p-6">
            <div className="flex items-center gap-3 mb-4">
                <CalculatorIcon className="w-6 h-6 text-blueprint-primary" />
                <h3 className="text-xl font-bold text-white">{tool.title}</h3>
            </div>
            <p className="text-gray-400 mb-6">{tool.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {tool.inputs?.map(input => (
                    <div key={input.name}>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            {input.label} {input.unit && `(${input.unit})`}
                        </label>
                        <input
                            type={input.type}
                            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-blueprint-primary/50 focus:border-blueprint-primary"
                            placeholder={input.default?.toString() || ''}
                            onChange={(e) => handleInputChange(toolId, input.name, e.target.value)}
                        />
                    </div>
                ))}
            </div>
            
            <button
                onClick={() => calculateTool(toolId)}
                className="w-full px-4 py-2 bg-blueprint-primary text-white rounded-lg hover:bg-blueprint-primary/90 transition-colors font-medium"
            >
                Calculate
            </button>
            
            {toolResults?.[toolId] && (
                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="font-bold text-green-400 mb-2">Results:</h4>
                    {typeof toolResults[toolId] === 'object' ? (
                        <div className="space-y-2">
                            {Object.entries(toolResults[toolId]).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                    <span className="text-gray-300 capitalize">{key.replace('_', ' ')}:</span>
                                    <span className="text-white font-mono">{value}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-white font-mono text-lg">{toolResults[toolId]}</p>
                    )}
                </div>
            )}
        </GlassPanel>
    );

    const renderChecklist = () => (
        <div className="space-y-6">
            {Object.entries(dailyChecklist).map(([timeOfDay, tasks]) => (
                <GlassPanel key={timeOfDay} className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4 capitalize flex items-center gap-2">
                        <ClockIcon className="w-5 h-5 text-blueprint-primary" />
                        {timeOfDay} Routine
                    </h3>
                    <div className="space-y-3">
                        {tasks.map((task, i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-gray-600 text-blueprint-primary focus:ring-blueprint-primary/50"
                                />
                                <div className="flex-1">
                                    <p className="text-white font-medium">{task.task}</p>
                                    <p className="text-sm text-gray-400">{task.category}</p>
                                </div>
                                <span className="text-sm font-mono text-blueprint-primary">{task.time}</span>
                            </div>
                        ))}
                    </div>
                </GlassPanel>
            ))}
        </div>
    );

    const renderCosts = () => (
        <div className="space-y-8">
            {/* Blueprint Costs */}
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Blueprint Protocol Costs</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <GlassPanel className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyDollarIcon className="w-6 h-6 text-red-400" />
                            <h4 className="text-lg font-bold text-white">Daily Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{costCalculator.inr.daily.food.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{costCalculator.inr.daily.supplements}</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-red-400 font-mono">₹{costCalculator.inr.daily.total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyDollarIcon className="w-6 h-6 text-red-400" />
                            <h4 className="text-lg font-bold text-white">Monthly Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.monthly.food/1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.monthly.supplements/1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Lab Tests</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.monthly.lab_tests/1000).toFixed(0)}K</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-red-400 font-mono">₹{(costCalculator.inr.monthly.total/1000).toFixed(0)}K</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyDollarIcon className="w-6 h-6 text-red-400" />
                            <h4 className="text-lg font-bold text-white">Annual Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.annual.food/100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.annual.supplements/100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Lab Tests</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.annual.lab_tests/100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Equipment</span>
                                <span className="text-white font-mono">₹{(costCalculator.inr.annual.equipment/100000).toFixed(1)}L</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-red-400 font-mono">₹{(costCalculator.inr.annual.total/100000).toFixed(1)}L</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>
                </div>
            </div>

            {/* Indian Alternative Costs */}
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Indian Alternative Costs</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <GlassPanel className="p-6 border-green-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyRupeeIcon className="w-6 h-6 text-green-400" />
                            <h4 className="text-lg font-bold text-white">Daily Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{indianCostCalculator.daily.food}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{indianCostCalculator.daily.supplements}</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-green-400 font-mono">₹{indianCostCalculator.daily.total}</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6 border-green-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyRupeeIcon className="w-6 h-6 text-green-400" />
                            <h4 className="text-lg font-bold text-white">Monthly Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.monthly.food/1000).toFixed(1)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.monthly.supplements/1000).toFixed(1)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Lab Tests</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.monthly.lab_tests/1000).toFixed(1)}K</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-green-400 font-mono">₹{(indianCostCalculator.monthly.total/1000).toFixed(1)}K</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6 border-green-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <CurrencyRupeeIcon className="w-6 h-6 text-green-400" />
                            <h4 className="text-lg font-bold text-white">Annual Cost</h4>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Food</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.annual.food/1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Supplements</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.annual.supplements/1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Lab Tests</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.annual.lab_tests/1000).toFixed(0)}K</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Equipment</span>
                                <span className="text-white font-mono">₹{(indianCostCalculator.annual.equipment/1000).toFixed(0)}K</span>
                            </div>
                            <div className="border-t border-white/10 pt-2">
                                <div className="flex justify-between font-bold">
                                    <span className="text-white">Total</span>
                                    <span className="text-green-400 font-mono">₹{(indianCostCalculator.annual.total/1000).toFixed(0)}K</span>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>
                </div>
            </div>

            {/* Savings Summary */}
            <GlassPanel className="p-6 bg-gradient-to-r from-blue-500/10 to-green-500/10 border-blue-500/20">
                <h3 className="text-xl font-bold text-white mb-4 text-center">💰 Your Potential Savings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div>
                        <p className="text-2xl font-bold text-blue-400">₹{(costCalculator.inr.daily.total - indianCostCalculator.daily.total).toLocaleString()}</p>
                        <p className="text-sm text-gray-400">Daily Savings</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-blue-400">₹{((costCalculator.inr.monthly.total - indianCostCalculator.monthly.total)/1000).toFixed(0)}K</p>
                        <p className="text-sm text-gray-400">Monthly Savings</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-blue-400">₹{((costCalculator.inr.annual.total - indianCostCalculator.annual.total)/100000).toFixed(1)}L</p>
                        <p className="text-sm text-gray-400">Annual Savings</p>
                    </div>
                </div>
                <p className="text-center text-green-400 mt-4 font-semibold">
                    Save 96% while maintaining the same nutritional benefits! 🎉
                </p>
            </GlassPanel>
        </div>
    );

    const renderBiomarkers = () => (
        <div className="space-y-6">
            {Object.entries(blueprintTools.biomarkerTracker.categories).map(([category, biomarkers]) => (
                <GlassPanel key={category} className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4 capitalize flex items-center gap-2">
                        <HeartIcon className="w-5 h-5 text-red-400" />
                        {category.replace('_', ' ')} Biomarkers
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {biomarkers.map((biomarker, i) => (
                            <div key={i} className="p-4 rounded-lg bg-white/5 border border-white/5">
                                <h4 className="font-bold text-white mb-2">{biomarker.name}</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">Target:</span>
                                        <span className="text-green-400">{biomarker.target} {biomarker.unit}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">Bryan's:</span>
                                        <span className="text-blueprint-primary">{biomarker.optimal} {biomarker.unit}</span>
                                    </div>
                                </div>
                                <input
                                    type="number"
                                    placeholder="Your value"
                                    className="w-full mt-3 px-3 py-2 bg-white/5 border border-white/10 rounded text-white text-sm focus:ring-2 focus:ring-blueprint-primary/50"
                                />
                            </div>
                        ))}
                    </div>
                </GlassPanel>
            ))}
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blueprint-primary to-blueprint-accent">
                    Blueprint Tools & Calculators
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Actionable tools based on Bryan Johnson's Blueprint protocol to optimize your health and longevity.
                </p>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <h3 className="font-bold text-green-400">Indian Diet Savings</h3>
                        <p className="text-2xl font-bold text-white">82%</p>
                        <p className="text-sm text-gray-400">vs Original Blueprint</p>
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <h3 className="font-bold text-blue-400">Daily Cost</h3>
                        <p className="text-2xl font-bold text-white">₹1,040</p>
                        <p className="text-sm text-gray-400">Complete nutrition</p>
                    </div>
                    <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                        <h3 className="font-bold text-purple-400">Spice Benefits</h3>
                        <p className="text-2xl font-bold text-white">100x</p>
                        <p className="text-sm text-gray-400">More antioxidants</p>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-4 border-b border-white/10 pb-4">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
                            activeTab === tab.id
                                ? 'bg-blueprint-primary text-white shadow-lg shadow-blueprint-primary/25'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                    >
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="animate-in">
                {activeTab === 'calculators' && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {Object.entries(blueprintTools).map(([toolId, tool]) => 
                                tool.inputs ? renderCalculator(toolId, tool) : null
                            )}
                        </div>
                        
                        {/* Indian Recipe Calculator */}
                        <GlassPanel className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <CalculatorIcon className="w-6 h-6 text-orange-400" />
                                <h3 className="text-xl font-bold text-white">Indian Recipe Calculator</h3>
                            </div>
                            <p className="text-gray-400 mb-6">Calculate nutrition and cost for Indian Blueprint alternatives</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Recipe Type</label>
                                    <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-orange-400/50">
                                        <option value="dal">Protein Power Dal</option>
                                        <option value="khichdi">Golden Immunity Khichdi</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Servings</label>
                                    <input
                                        type="number"
                                        defaultValue="4"
                                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-orange-400/50"
                                    />
                                </div>
                                <div className="flex items-end">
                                    <button className="w-full px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-colors font-medium border border-orange-500/30">
                                        Calculate
                                    </button>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold text-white mb-3">Scaled Ingredients:</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between p-2 bg-white/5 rounded">
                                            <span className="text-gray-300">Mixed Dal</span>
                                            <span className="text-white">240g</span>
                                        </div>
                                        <div className="flex justify-between p-2 bg-white/5 rounded">
                                            <span className="text-gray-300">Spinach</span>
                                            <span className="text-white">400g</span>
                                        </div>
                                        <div className="flex justify-between p-2 bg-white/5 rounded">
                                            <span className="text-gray-300">Spices & Oil</span>
                                            <span className="text-white">4 portions</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-bold text-white mb-3">Nutrition Summary:</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Total Cost:</span>
                                            <span className="text-green-400 font-mono">₹180</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Total Calories:</span>
                                            <span className="text-white font-mono">1,680</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Protein:</span>
                                            <span className="text-blue-400 font-mono">72g</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Fiber:</span>
                                            <span className="text-purple-400 font-mono">60g</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlassPanel>
                    </div>
                )}
                
                {activeTab === 'checklist' && renderChecklist()}
                {activeTab === 'costs' && renderCosts()}
                {activeTab === 'biomarkers' && renderBiomarkers()}
            </div>
        </div>
    );
}