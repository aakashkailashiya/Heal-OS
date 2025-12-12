// Enhanced Blueprint Protocol Data - Based on Bryan Johnson's actual protocol
export const protocolData = {
    diet: {
        title: "Blueprint Daily Diet",
        calories: 1977,
        macros: { protein: "19%", carbs: "33%", fat: "48%" },
        totalCost: "$71/day",
        meals: [
            {
                id: "green-giant",
                name: "Green Giant",
                time: "06:00 AM",
                calories: 737,
                cost: "$26.39",
                ingredients: [
                    "Black Lentils (45g)", "Broccoli (250g)", "Cauliflower (150g)", 
                    "Shiitake Mushrooms (50g)", "Garlic (1 clove)", "Ginger (3g)",
                    "Lime (1 tbsp)", "Cumin (1 tsp)", "Apple Cider Vinegar (1 tbsp)",
                    "Hemp Seeds (1 tbsp)", "Extra Virgin Olive Oil (15ml)"
                ],
                description: "Nutrient-dense breakfast optimized for longevity biomarkers.",
                biomarkers: ["Reduces inflammation", "Supports gut microbiome", "Antioxidant rich"]
            },
            {
                id: "super-veggie",
                name: "Super Veggie",
                time: "11:00 AM",
                calories: 566,
                cost: "$17.33",
                ingredients: [
                    "Sweet Potato (300g)", "Red Cabbage (60g)", "Chickpeas (45g)",
                    "Asparagus (100g)", "Baby Spinach (60g)", "Avocado (50g)",
                    "Walnuts (15g)", "Pomegranate Seeds (20g)", "Balsamic Vinegar (1 tbsp)"
                ],
                description: "Colorful, fiber-rich meal supporting cardiovascular health.",
                biomarkers: ["Improves HDL/LDL ratio", "Supports nitric oxide", "Fiber for gut health"]
            },
            {
                id: "nutty-pudding",
                name: "Nutty Pudding",
                time: "17:00 PM",
                calories: 674,
                cost: "$27.28",
                ingredients: [
                    "Macadamia Nuts (20g)", "Walnuts (15g)", "Brazil Nuts (2 nuts)",
                    "Ground Flaxseed (1 tbsp)", "Chia Seeds (1 tbsp)", "Cocoa Powder (2.5g)",
                    "Blueberries (60g)", "Pomegranate Juice (30ml)", "Pea Protein (29g)",
                    "Creatine (2.5g)", "Collagen Peptides (7g)", "Spermidine (1mg)"
                ],
                description: "Evening meal rich in healthy fats and longevity compounds.",
                biomarkers: ["Supports brain health", "Muscle protein synthesis", "Cellular autophagy"]
            }
        ]
    },
    supplements: {
        title: "Blueprint Supplement Stack",
        count: "54 Pills + Powders Daily",
        totalCost: "$343/month",
        categories: {
            longevity: [
                { name: "Rapamycin", dose: "13mg weekly", purpose: "mTOR inhibition", prescription: true },
                { name: "Metformin", dose: "1500mg daily", purpose: "Glucose regulation", prescription: true },
                { name: "17α-Estradiol", dose: "Daily", purpose: "Longevity hormone", prescription: true }
            ],
            foundation: [
                { name: "Vitamin D3", dose: "2000 IU", purpose: "Bone & immune health", timing: "Morning" },
                { name: "Vitamin K2 (MK-7)", dose: "600mcg", purpose: "Calcium transport", timing: "Morning" },
                { name: "Vitamin B12", dose: "1mg", purpose: "Energy & nervous system", timing: "Morning" },
                { name: "Folate", dose: "800mcg", purpose: "DNA synthesis", timing: "Morning" },
                { name: "Magnesium Glycinate", dose: "500mg", purpose: "Sleep & muscle function", timing: "Evening" }
            ],
            performance: [
                { name: "Creatine Monohydrate", dose: "2.5g", purpose: "Muscle & brain energy", timing: "Post-workout" },
                { name: "Whey Protein", dose: "29g", purpose: "Muscle protein synthesis", timing: "Post-workout" },
                { name: "Collagen Peptides", dose: "7g", purpose: "Skin & joint health", timing: "Morning" }
            ],
            antioxidants: [
                { name: "N-Acetyl Cysteine", dose: "1800mg", purpose: "Glutathione precursor", timing: "Morning" },
                { name: "Vitamin C", dose: "1000mg", purpose: "Immune & collagen support", timing: "Morning" },
                { name: "Vitamin E", dose: "67mg", purpose: "Antioxidant protection", timing: "Morning" },
                { name: "CoQ10", dose: "100mg", purpose: "Mitochondrial support", timing: "Morning" }
            ]
        }
    },
    exercise: {
        title: "Blueprint Exercise Protocol",
        duration: "45-60 min daily",
        weekly_schedule: "6 days/week + 1 rest day",
        philosophy: "High intensity, low volume, perfect form",
        routine: [
            { 
                name: "Leg Extensions", 
                sets: "1 set to failure", 
                reps: "15-20", 
                rest: "90s",
                focus: "Quadriceps isolation"
            },
            { 
                name: "Leg Curls", 
                sets: "1 set to failure", 
                reps: "15-20", 
                rest: "90s",
                focus: "Hamstring isolation"
            },
            { 
                name: "Calf Raises", 
                sets: "1 set to failure", 
                reps: "15-25", 
                rest: "60s",
                focus: "Calf muscle development"
            },
            { 
                name: "Tibialis Raises", 
                sets: "1 set to failure", 
                reps: "25", 
                rest: "60s",
                focus: "Shin muscle balance"
            },
            { 
                name: "Poliquin Step Ups", 
                sets: "3 sets each leg", 
                reps: "10", 
                rest: "60s",
                focus: "Unilateral leg strength"
            },
            { 
                name: "Back Extensions", 
                sets: "1 set to failure", 
                reps: "10-15", 
                rest: "90s",
                focus: "Posterior chain"
            }
        ],
        recovery: {
            sleep: "8+ hours nightly",
            hrv: "Monitor daily",
            resting_hr: "Target <50 bpm",
            recovery_tools: ["Red light therapy", "Compression therapy", "Cold therapy"]
        }
    },
    sleep: {
        title: "Blueprint Sleep Protocol",
        target: "8+ hours nightly",
        bedtime: "20:30 PM",
        wake_time: "05:00 AM",
        environment: {
            temperature: "68-70°F (20-21°C)",
            darkness: "Complete blackout",
            noise: "White noise or silence",
            air_quality: "HEPA filtered"
        },
        routine: [
            { time: "18:00", action: "Last meal of the day" },
            { time: "19:00", action: "Blue light blocking glasses" },
            { time: "19:30", action: "Dim lighting throughout house" },
            { time: "20:00", action: "No screens, reading only" },
            { time: "20:30", action: "Bedtime routine begins" },
            { time: "21:00", action: "Lights out, sleep tracking on" }
        ],
        supplements: [
            { name: "Melatonin", dose: "300mcg", timing: "30 min before bed" },
            { name: "Magnesium Glycinate", dose: "500mg", timing: "1 hour before bed" }
        ]
    }
};

// Blueprint Biomarkers & Targets
export const biomarkerTargets = {
    cardiovascular: {
        resting_hr: { target: "<50 bpm", current: 49 },
        blood_pressure: { target: "<120/80", current: "108/68" },
        vo2_max: { target: ">50 ml/kg/min", current: 57.8 },
        cholesterol_total: { target: "<200 mg/dL", current: 123 },
        hdl: { target: ">40 mg/dL", current: 87 },
        ldl: { target: "<100 mg/dL", current: 25 }
    },
    metabolic: {
        fasting_glucose: { target: "70-99 mg/dL", current: 82 },
        hba1c: { target: "<5.7%", current: 4.9 },
        insulin: { target: "<10 μIU/mL", current: 2.3 },
        triglycerides: { target: "<150 mg/dL", current: 55 }
    },
    longevity: {
        biological_age: { target: "Reverse aging", current: "5.1 years younger" },
        telomere_length: { target: "Maintain/increase", current: "Above average" },
        inflammation_crp: { target: "<1.0 mg/L", current: 0.1 }
    }
};
