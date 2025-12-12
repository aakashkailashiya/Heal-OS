// Indian Diet Alternatives - Low Cost, High Nutrition
export const indianDietData = {
    philosophy: {
        title: "Ayurvedic Blueprint - Indian Longevity Diet",
        description: "Ancient wisdom meets modern science. Achieve Blueprint-level nutrition using affordable Indian ingredients and traditional cooking methods.",
        principles: [
            "Seasonal eating (Ritucharya)",
            "Digestive fire optimization (Agni)",
            "Dosha balancing through food",
            "Spice-based antioxidant delivery",
            "Plant-forward nutrition"
        ]
    },
    
    costComparison: {
        blueprint: { daily: 5900, monthly: 177000 }, // ₹71 * 83 (USD to INR)
        indian: { daily: 1040, monthly: 31200 }, // ₹12.50 * 83
        savings: { daily: 4860, monthly: 145800, annual: 1749600 }
    },

    meals: [
        {
            id: "morning-elixir",
            name: "Morning Detox Elixir",
            time: "06:00 AM",
            calories: 180,
            cost: "₹25",
            blueprintEquivalent: "Green Giant",
            ingredients: [
                "Turmeric (1 tsp)", "Ginger (1 inch)", "Lemon (1/2)", 
                "Black Pepper (pinch)", "Honey (1 tsp)", "Warm Water (250ml)",
                "Amla Powder (1 tsp)", "Tulsi Leaves (5-6)"
            ],
            benefits: [
                "Anti-inflammatory (Curcumin + Piperine)",
                "Vitamin C boost (Amla = 20x oranges)",
                "Digestive fire activation",
                "Liver detoxification"
            ],
            preparation: "Mix all ingredients in warm water. Consume on empty stomach."
        },
        {
            id: "power-dal",
            name: "Protein Power Dal",
            time: "12:00 PM", 
            calories: 420,
            cost: "₹45",
            blueprintEquivalent: "Super Veggie",
            ingredients: [
                "Mixed Dal (Moong+Masoor+Chana) 60g", "Spinach 100g", "Bottle Gourd 150g",
                "Tomato (1 medium)", "Onion (1 small)", "Garlic (3 cloves)",
                "Cumin Seeds (1 tsp)", "Coriander Seeds (1 tsp)", "Mustard Oil (1 tsp)",
                "Hing (Asafoetida) pinch", "Curry Leaves (8-10)"
            ],
            benefits: [
                "Complete amino acid profile",
                "High fiber (15g+)",
                "Folate and iron rich",
                "Prebiotic support"
            ],
            preparation: "Pressure cook dal with vegetables. Temper with spices in mustard oil."
        },
        {
            id: "golden-khichdi",
            name: "Golden Immunity Khichdi",
            time: "19:00 PM",
            calories: 380,
            cost: "₹35",
            blueprintEquivalent: "Nutty Pudding",
            ingredients: [
                "Brown Rice (30g)", "Moong Dal (30g)", "Ghee (1 tsp)",
                "Turmeric (1/2 tsp)", "Ginger (1 inch)", "Green Vegetables (100g)",
                "Pumpkin Seeds (1 tbsp)", "Flax Seeds (1 tsp)", "Coconut (fresh, 20g)",
                "Black Mustard Seeds (1/2 tsp)", "Curry Leaves (6-8)"
            ],
            benefits: [
                "Easy digestion (Tridoshic)",
                "Omega-3 from flax and pumpkin seeds",
                "Magnesium and zinc rich",
                "Calming for nervous system"
            ],
            preparation: "Cook rice and dal together. Add vegetables and spices. Garnish with seeds."
        }
    ],

    supplements: {
        title: "Indian Herbal Stack",
        philosophy: "Rasayana (Rejuvenative) herbs for longevity",
        dailyCost: "₹180",
        categories: {
            adaptogens: [
                { name: "Ashwagandha", dose: "500mg", cost: "₹15", purpose: "Stress & cortisol management", timing: "Evening" },
                { name: "Brahmi (Bacopa)", dose: "300mg", cost: "₹12", purpose: "Cognitive enhancement", timing: "Morning" },
                { name: "Shankhpushpi", dose: "250mg", cost: "₹10", purpose: "Memory & focus", timing: "Morning" }
            ],
            immunity: [
                { name: "Giloy (Guduchi)", dose: "500mg", cost: "₹8", purpose: "Immune modulation", timing: "Morning" },
                { name: "Tulsi Extract", dose: "300mg", cost: "₹6", purpose: "Respiratory health", timing: "Evening" },
                { name: "Amla (Vitamin C)", dose: "1000mg", cost: "₹5", purpose: "Antioxidant powerhouse", timing: "Morning" }
            ],
            digestion: [
                { name: "Triphala", dose: "500mg", cost: "₹8", purpose: "Digestive health & detox", timing: "Before bed" },
                { name: "Hingvastak Churna", dose: "1g", cost: "₹3", purpose: "Digestive fire", timing: "After meals" }
            ],
            longevity: [
                { name: "Shilajit", dose: "300mg", cost: "₹25", purpose: "Mitochondrial support", timing: "Morning" },
                { name: "Chyawanprash", dose: "1 tbsp", cost: "₹12", purpose: "Rasayana formula", timing: "Morning" }
            ]
        }
    },

    spicePharmacy: {
        title: "Indian Spice Pharmacy",
        description: "Every spice is medicine - maximize bioavailability and health benefits",
        spices: [
            {
                name: "Turmeric (Haldi)",
                activeCompound: "Curcumin",
                benefits: ["Anti-inflammatory", "Antioxidant", "Neuroprotective"],
                bioavailability: "Combine with black pepper (piperine) + fat",
                dailyDose: "1-2 tsp",
                cost: "₹2/day"
            },
            {
                name: "Black Pepper (Kali Mirch)",
                activeCompound: "Piperine", 
                benefits: ["Enhances nutrient absorption", "Thermogenic", "Digestive"],
                bioavailability: "Fresh ground is best",
                dailyDose: "1/4 tsp",
                cost: "₹1/day"
            },
            {
                name: "Ginger (Adrak)",
                activeCompound: "Gingerol",
                benefits: ["Anti-nausea", "Anti-inflammatory", "Digestive"],
                bioavailability: "Fresh > dried, combine with lemon",
                dailyDose: "1 inch piece",
                cost: "₹3/day"
            },
            {
                name: "Cinnamon (Dalchini)",
                activeCompound: "Cinnamaldehyde",
                benefits: ["Blood sugar control", "Antioxidant", "Anti-microbial"],
                bioavailability: "Ceylon > Cassia variety",
                dailyDose: "1/2 tsp",
                cost: "₹4/day"
            },
            {
                name: "Fenugreek (Methi)",
                activeCompound: "4-hydroxyisoleucine",
                benefits: ["Glucose metabolism", "Testosterone support", "Fiber"],
                bioavailability: "Soak overnight, consume morning",
                dailyDose: "1 tsp seeds",
                cost: "₹2/day"
            },
            {
                name: "Cumin (Jeera)",
                activeCompound: "Cuminaldehyde",
                benefits: ["Iron absorption", "Digestive", "Weight management"],
                bioavailability: "Roast and grind fresh",
                dailyDose: "1 tsp",
                cost: "₹1/day"
            }
        ]
    },

    regionalVariations: {
        north: {
            staples: ["Wheat", "Mustard Oil", "Dairy", "Seasonal Vegetables"],
            specialties: ["Sarson ka Saag + Makki Roti", "Rajma", "Chole", "Lassi with Probiotics"]
        },
        south: {
            staples: ["Rice", "Coconut", "Curry Leaves", "Tamarind"],
            specialties: ["Sambar", "Rasam", "Coconut Chutney", "Fermented Idli/Dosa"]
        },
        west: {
            staples: ["Millets", "Jaggery", "Peanuts", "Kokum"],
            specialties: ["Bhakri", "Zunka", "Sol Kadhi", "Nachni Roti"]
        },
        east: {
            staples: ["Rice", "Fish", "Mustard", "Jaggery"],
            specialties: ["Fish Curry", "Posto", "Mishti Doi", "Panta Bhat"]
        }
    },

    seasonalEating: {
        summer: {
            foods: ["Cucumber", "Watermelon", "Mint", "Curd", "Coconut Water"],
            avoid: ["Heavy oils", "Excessive heat-generating spices"],
            benefits: "Cooling and hydrating"
        },
        monsoon: {
            foods: ["Ginger", "Turmeric", "Garlic", "Light soups", "Herbal teas"],
            avoid: ["Raw foods", "Street food", "Excessive water"],
            benefits: "Immunity and digestion support"
        },
        winter: {
            foods: ["Ghee", "Nuts", "Warming spices", "Root vegetables", "Jaggery"],
            avoid: ["Cold foods", "Excessive raw foods"],
            benefits: "Warmth and nourishment"
        }
    },

    cookingMethods: {
        title: "Nutrient-Preserving Indian Cooking",
        methods: [
            {
                technique: "Tadka (Tempering)",
                purpose: "Activate fat-soluble compounds in spices",
                method: "Heat oil/ghee, add whole spices, then ground spices",
                nutrients: "Maximizes curcumin, piperine absorption"
            },
            {
                technique: "Pressure Cooking",
                purpose: "Retain nutrients while reducing cooking time",
                method: "High pressure, minimal water",
                nutrients: "Preserves B-vitamins, minerals"
            },
            {
                technique: "Fermentation",
                purpose: "Increase bioavailability and probiotics",
                method: "Natural fermentation (idli, dosa, dhokla)",
                nutrients: "Increases B12, folate, digestibility"
            },
            {
                technique: "Sprouting",
                purpose: "Activate enzymes and increase nutrients",
                method: "Soak, drain, sprout for 24-48 hours",
                nutrients: "Increases vitamin C, protein quality"
            }
        ]
    },

    budgetOptimization: {
        title: "Maximum Nutrition, Minimum Cost",
        strategies: [
            {
                tip: "Buy in Bulk",
                savings: "30-40%",
                items: ["Dals", "Rice", "Spices", "Dry fruits"]
            },
            {
                tip: "Seasonal Shopping",
                savings: "50-60%", 
                items: ["Vegetables", "Fruits", "Leafy greens"]
            },
            {
                tip: "Local Sourcing",
                savings: "20-30%",
                items: ["Farmer's markets", "Local vendors", "Co-ops"]
            },
            {
                tip: "Grow Your Own",
                savings: "80-90%",
                items: ["Herbs", "Microgreens", "Sprouts", "Tulsi"]
            }
        ]
    },

    nutritionalComparison: {
        title: "Indian Diet vs Blueprint Nutrition",
        metrics: [
            {
                nutrient: "Protein",
                blueprint: "130g",
                indian: "125g",
                sources: "Dal combinations provide complete amino acids"
            },
            {
                nutrient: "Fiber",
                blueprint: "45g",
                indian: "50g+",
                sources: "Vegetables, whole grains, legumes"
            },
            {
                nutrient: "Antioxidants",
                blueprint: "High",
                indian: "Very High",
                sources: "Turmeric, amla, curry leaves, spices"
            },
            {
                nutrient: "Omega-3",
                blueprint: "2.5g",
                indian: "2.0g",
                sources: "Flax, chia, walnuts, mustard oil"
            },
            {
                nutrient: "Polyphenols",
                blueprint: "High",
                indian: "Extremely High",
                sources: "Spices provide 100x more than typical Western diet"
            }
        ]
    }
};

// Sample 7-day Indian Blueprint meal plan
export const weeklyMealPlan = {
    monday: {
        morning: "Turmeric Ginger Tea + Amla",
        lunch: "Moong Dal + Spinach + Brown Rice",
        evening: "Vegetable Khichdi + Ghee",
        cost: "₹120"
    },
    tuesday: {
        morning: "Tulsi Tea + Soaked Almonds",
        lunch: "Chana Dal + Bottle Gourd + Roti",
        evening: "Oats Upma + Vegetables",
        cost: "₹115"
    },
    wednesday: {
        morning: "Ginger Lemon Water + Dates",
        lunch: "Masoor Dal + Cauliflower + Rice",
        evening: "Quinoa Khichdi + Coconut",
        cost: "₹125"
    },
    thursday: {
        morning: "Amla Juice + Walnuts",
        lunch: "Mixed Dal + Pumpkin + Bajra Roti",
        evening: "Vegetable Soup + Flax Seeds",
        cost: "₹110"
    },
    friday: {
        morning: "Turmeric Milk + Figs",
        lunch: "Toor Dal + Okra + Brown Rice",
        evening: "Millet Porridge + Nuts",
        cost: "₹118"
    },
    saturday: {
        morning: "Green Tea + Sprouted Moong",
        lunch: "Rajma + Spinach + Roti",
        evening: "Vegetable Khichdi + Pumpkin Seeds",
        cost: "₹130"
    },
    sunday: {
        morning: "Brahmi Tea + Almonds",
        lunch: "Chole + Mixed Vegetables + Rice",
        evening: "Daliya Upma + Coconut Chutney",
        cost: "₹135"
    }
};