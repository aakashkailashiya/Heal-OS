import { useState } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { indianDietData, weeklyMealPlan } from '../data/indianDiet';
import { 
    CurrencyRupeeIcon,
    SparklesIcon,
    HeartIcon,
    BeakerIcon,
    CalendarDaysIcon,
    MapPinIcon,
    SunIcon,
    CloudIcon,
    StarIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function IndianDiet() {
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedRegion, setSelectedRegion] = useState('north');
    const [selectedSeason, setSelectedSeason] = useState('summer');

    const tabs = [
        { id: 'overview', label: 'Overview', icon: HeartIcon },
        { id: 'meals', label: 'Daily Meals', icon: SparklesIcon },
        { id: 'supplements', label: 'Herbal Stack', icon: BeakerIcon },
        { id: 'spices', label: 'Spice Pharmacy', icon: SparklesIcon },
        { id: 'regional', label: 'Regional Variations', icon: MapPinIcon },
        { id: 'weekly', label: 'Weekly Plan', icon: CalendarDaysIcon }
    ];

    const seasons = [
        { id: 'summer', label: 'Summer', icon: SunIcon, color: 'text-orange-400' },
        { id: 'monsoon', label: 'Monsoon', icon: CloudIcon, color: 'text-blue-400' },
        { id: 'winter', label: 'Winter', icon: StarIcon, color: 'text-cyan-400' }
    ];

    const renderOverview = () => (
        <div className="space-y-8">
            {/* Hero Section */}
            <GlassPanel className="p-8 text-center">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 mb-4">
                    {indianDietData.philosophy.title}
                </h2>
                <p className="text-gray-300 text-lg mb-6 max-w-3xl mx-auto">
                    {indianDietData.philosophy.description}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    {indianDietData.philosophy.principles.map((principle, i) => (
                        <span key={i} className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-300 text-sm">
                            {principle}
                        </span>
                    ))}
                </div>
            </GlassPanel>

            {/* Cost Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassPanel className="p-6 border-red-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <CurrencyRupeeIcon className="w-8 h-8 text-red-400" />
                        <h3 className="text-xl font-bold text-white">Blueprint Cost</h3>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Daily</span>
                            <span className="text-red-400 font-mono">₹{indianDietData.costComparison.blueprint.daily.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Monthly</span>
                            <span className="text-red-400 font-mono">₹{(indianDietData.costComparison.blueprint.monthly/1000).toFixed(0)}K</span>
                        </div>
                    </div>
                </GlassPanel>

                <GlassPanel className="p-6 border-green-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <CurrencyRupeeIcon className="w-8 h-8 text-green-400" />
                        <h3 className="text-xl font-bold text-white">Indian Diet Cost</h3>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Daily</span>
                            <span className="text-green-400 font-mono">₹{indianDietData.costComparison.indian.daily.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Monthly</span>
                            <span className="text-green-400 font-mono">₹{(indianDietData.costComparison.indian.monthly/1000).toFixed(0)}K</span>
                        </div>
                    </div>
                </GlassPanel>

                <GlassPanel className="p-6 border-blue-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <SparklesIcon className="w-8 h-8 text-blue-400" />
                        <h3 className="text-xl font-bold text-white">Your Savings</h3>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Daily</span>
                            <span className="text-blue-400 font-mono">₹{indianDietData.costComparison.savings.daily.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Annual</span>
                            <span className="text-blue-400 font-mono">₹{(indianDietData.costComparison.savings.annual/100000).toFixed(1)}L</span>
                        </div>
                    </div>
                </GlassPanel>
            </div>

            {/* Nutritional Comparison */}
            <GlassPanel className="p-6">
                <h3 className="text-2xl font-bold text-white mb-6">Nutritional Comparison</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {indianDietData.nutritionalComparison.metrics.map((metric, i) => (
                        <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <h4 className="font-bold text-white mb-2">{metric.nutrient}</h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Blueprint:</span>
                                    <span className="text-blue-400">{metric.blueprint}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Indian Diet:</span>
                                    <span className="text-green-400">{metric.indian}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">{metric.sources}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </GlassPanel>
        </div>
    );

    const renderMeals = () => (
        <div className="space-y-6">
            {indianDietData.meals.map((meal, i) => (
                <GlassPanel key={meal.id} className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 flex items-center justify-center text-2xl">
                            {i === 0 ? '🌅' : i === 1 ? '🍛' : '🌙'}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{meal.name}</h3>
                                    <div className="flex gap-4 text-sm text-gray-400 mt-1">
                                        <span>{meal.calories} cal</span>
                                        <span>{meal.cost}</span>
                                        <span className="text-blue-400">≈ {meal.blueprintEquivalent}</span>
                                    </div>
                                </div>
                                <span className="text-orange-400 font-mono text-sm">{meal.time}</span>
                            </div>
                            
                            <p className="text-gray-300 mb-4">{meal.preparation}</p>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold text-white mb-2">Ingredients:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {meal.ingredients.map(ingredient => (
                                            <span key={ingredient} className="px-2 py-1 bg-orange-500/10 border border-orange-500/20 rounded text-xs text-orange-300">
                                                {ingredient}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-semibold text-white mb-2">Health Benefits:</h4>
                                    <div className="space-y-1">
                                        {meal.benefits.map(benefit => (
                                            <div key={benefit} className="flex items-center gap-2 text-sm">
                                                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                                                <span className="text-gray-300">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassPanel>
            ))}
        </div>
    );

    const renderSupplements = () => (
        <div className="space-y-6">
            <GlassPanel className="p-6">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-white mb-2">{indianDietData.supplements.title}</h2>
                    <p className="text-gray-400">{indianDietData.supplements.philosophy}</p>
                    <p className="text-green-400 font-mono mt-2">Daily Cost: {indianDietData.supplements.dailyCost}</p>
                </div>
            </GlassPanel>

            {Object.entries(indianDietData.supplements.categories).map(([category, supplements]) => (
                <GlassPanel key={category} className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4 capitalize flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${
                            category === 'adaptogens' ? 'bg-purple-500' :
                            category === 'immunity' ? 'bg-green-500' :
                            category === 'digestion' ? 'bg-blue-500' :
                            'bg-orange-500'
                        }`}></span>
                        {category} Herbs
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {supplements.map((supplement, i) => (
                            <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex-1">
                                    <p className="font-bold text-white">{supplement.name}</p>
                                    <p className="text-xs text-gray-500 mt-1">{supplement.purpose}</p>
                                    <p className="text-xs text-orange-400 mt-1">⏰ {supplement.timing}</p>
                                </div>
                                <div className="text-right ml-4">
                                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-mono border border-green-500/20 block mb-1">
                                        {supplement.dose}
                                    </span>
                                    <span className="text-xs text-gray-400">{supplement.cost}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassPanel>
            ))}
        </div>
    );

    const renderSpices = () => (
        <div className="space-y-6">
            <GlassPanel className="p-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{indianDietData.spicePharmacy.title}</h2>
                <p className="text-gray-400">{indianDietData.spicePharmacy.description}</p>
            </GlassPanel>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {indianDietData.spicePharmacy.spices.map((spice, i) => (
                    <GlassPanel key={i} className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center text-xl">
                                🌶️
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-white">{spice.name}</h3>
                                <p className="text-sm text-orange-400 mb-2">Active: {spice.activeCompound}</p>
                                
                                <div className="space-y-3">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300">Benefits:</h4>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {spice.benefits.map(benefit => (
                                                <span key={benefit} className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded">
                                                    {benefit}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300">Bioavailability:</h4>
                                        <p className="text-xs text-gray-400 mt-1">{spice.bioavailability}</p>
                                    </div>
                                    
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-400">Daily: {spice.dailyDose}</span>
                                        <span className="text-sm font-mono text-green-400">{spice.cost}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>
                ))}
            </div>
        </div>
    );

    const renderRegional = () => (
        <div className="space-y-6">
            <div className="flex justify-center gap-4">
                {Object.keys(indianDietData.regionalVariations).map(region => (
                    <button
                        key={region}
                        onClick={() => setSelectedRegion(region)}
                        className={clsx(
                            'px-4 py-2 rounded-lg font-medium transition-all capitalize',
                            selectedRegion === region
                                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                    >
                        {region} India
                    </button>
                ))}
            </div>

            <GlassPanel className="p-6">
                <h3 className="text-xl font-bold text-white mb-4 capitalize">{selectedRegion} Indian Cuisine</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-gray-300 mb-3">Staple Foods:</h4>
                        <div className="space-y-2">
                            {indianDietData.regionalVariations[selectedRegion].staples.map(staple => (
                                <div key={staple} className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                    <span className="text-gray-300">{staple}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold text-gray-300 mb-3">Specialty Dishes:</h4>
                        <div className="space-y-2">
                            {indianDietData.regionalVariations[selectedRegion].specialties.map(specialty => (
                                <div key={specialty} className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                                    <span className="text-gray-300">{specialty}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </GlassPanel>

            {/* Seasonal Eating */}
            <GlassPanel className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">Seasonal Eating (Ritucharya)</h3>
                <div className="flex justify-center gap-4 mb-6">
                    {seasons.map(season => (
                        <button
                            key={season.id}
                            onClick={() => setSelectedSeason(season.id)}
                            className={clsx(
                                'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
                                selectedSeason === season.id
                                    ? 'bg-white/10 text-white border border-white/20'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                            )}
                        >
                            <season.icon className={`w-5 h-5 ${season.color}`} />
                            {season.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <h4 className="font-semibold text-green-400 mb-2">Recommended Foods:</h4>
                        <div className="space-y-1">
                            {indianDietData.seasonalEating[selectedSeason].foods.map(food => (
                                <span key={food} className="block text-sm text-gray-300">• {food}</span>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold text-red-400 mb-2">Foods to Avoid:</h4>
                        <div className="space-y-1">
                            {indianDietData.seasonalEating[selectedSeason].avoid.map(food => (
                                <span key={food} className="block text-sm text-gray-300">• {food}</span>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold text-blue-400 mb-2">Benefits:</h4>
                        <p className="text-sm text-gray-300">{indianDietData.seasonalEating[selectedSeason].benefits}</p>
                    </div>
                </div>
            </GlassPanel>
        </div>
    );

    const renderWeekly = () => (
        <div className="space-y-6">
            <GlassPanel className="p-6">
                <h2 className="text-2xl font-bold text-white mb-4 text-center">7-Day Indian Blueprint Meal Plan</h2>
                <p className="text-gray-400 text-center mb-6">Complete weekly plan with costs and nutritional balance</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(weeklyMealPlan).map(([day, meals]) => (
                        <div key={day} className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <h3 className="font-bold text-white mb-3 capitalize">{day}</h3>
                            <div className="space-y-2 text-sm">
                                <div>
                                    <span className="text-orange-400">Morning:</span>
                                    <p className="text-gray-300">{meals.morning}</p>
                                </div>
                                <div>
                                    <span className="text-blue-400">Lunch:</span>
                                    <p className="text-gray-300">{meals.lunch}</p>
                                </div>
                                <div>
                                    <span className="text-purple-400">Evening:</span>
                                    <p className="text-gray-300">{meals.evening}</p>
                                </div>
                                <div className="border-t border-white/10 pt-2 mt-3">
                                    <span className="text-green-400 font-mono">{meals.cost}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                    <p className="text-green-400 font-semibold">Weekly Total: ₹7,280</p>
                    <p className="text-sm text-gray-400 mt-1">vs Blueprint: ₹34,020 weekly savings!</p>
                </div>
            </GlassPanel>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
                    Indian Blueprint Diet
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Achieve Blueprint-level nutrition using affordable Indian ingredients, ancient Ayurvedic wisdom, and modern nutritional science.
                </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
                            activeTab === tab.id
                                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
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
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'meals' && renderMeals()}
                {activeTab === 'supplements' && renderSupplements()}
                {activeTab === 'spices' && renderSpices()}
                {activeTab === 'regional' && renderRegional()}
                {activeTab === 'weekly' && renderWeekly()}
            </div>
        </div>
    );
}