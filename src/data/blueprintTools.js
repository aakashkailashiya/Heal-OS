// Blueprint Actionable Tools & Calculators
export const blueprintTools = {
    // Biological Age Calculator
    biologicalAge: {
        title: "Biological Age Calculator",
        description: "Estimate your biological age based on key biomarkers",
        inputs: [
            { name: "chronological_age", label: "Chronological Age", type: "number", unit: "years" },
            { name: "resting_hr", label: "Resting Heart Rate", type: "number", unit: "bpm" },
            { name: "vo2_max", label: "VO2 Max", type: "number", unit: "ml/kg/min" },
            { name: "grip_strength", label: "Grip Strength", type: "number", unit: "kg" },
            { name: "flexibility", label: "Sit-and-Reach", type: "number", unit: "cm" },
            { name: "body_fat", label: "Body Fat %", type: "number", unit: "%" }
        ],
        calculate: (inputs) => {
            const { chronological_age, resting_hr, vo2_max, body_fat } = inputs;
            
            let ageModifier = 0;
            
            // Heart rate impact (lower is better)
            if (resting_hr < 50) ageModifier -= 3;
            else if (resting_hr < 60) ageModifier -= 1;
            else if (resting_hr > 80) ageModifier += 3;
            else if (resting_hr > 70) ageModifier += 1;
            
            // VO2 Max impact (higher is better)
            if (vo2_max > 50) ageModifier -= 4;
            else if (vo2_max > 40) ageModifier -= 2;
            else if (vo2_max < 25) ageModifier += 4;
            else if (vo2_max < 35) ageModifier += 2;
            
            // Body fat impact
            if (body_fat < 10) ageModifier -= 2;
            else if (body_fat < 15) ageModifier -= 1;
            else if (body_fat > 25) ageModifier += 3;
            else if (body_fat > 20) ageModifier += 1;
            
            return Math.max(18, chronological_age + ageModifier);
        }
    },

    // Sleep Optimization Calculator
    sleepOptimizer: {
        title: "Sleep Optimization Calculator",
        description: "Calculate optimal bedtime and wake time based on your schedule",
        inputs: [
            { name: "wake_time", label: "Desired Wake Time", type: "time" },
            { name: "sleep_duration", label: "Target Sleep Duration", type: "number", unit: "hours", default: 8 },
            { name: "wind_down", label: "Wind Down Time", type: "number", unit: "minutes", default: 30 }
        ],
        calculate: (inputs) => {
            const { wake_time, sleep_duration, wind_down } = inputs;
            const [wakeHour, wakeMin] = wake_time.split(':').map(Number);
            
            const totalSleepMinutes = sleep_duration * 60;
            const bedtimeMinutes = (wakeHour * 60 + wakeMin) - totalSleepMinutes;
            const windDownStart = bedtimeMinutes - wind_down;
            
            const formatTime = (minutes) => {
                let totalMins = minutes;
                if (totalMins < 0) totalMins += 24 * 60;
                const hours = Math.floor(totalMins / 60) % 24;
                const mins = totalMins % 60;
                return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
            };
            
            return {
                bedtime: formatTime(bedtimeMinutes),
                windDownStart: formatTime(windDownStart),
                lastMeal: formatTime(windDownStart - 120), // 2 hours before wind down
                blueLight: formatTime(windDownStart - 90)   // 1.5 hours before wind down
            };
        }
    },

    // Supplement Timing Optimizer
    supplementTiming: {
        title: "Supplement Timing Optimizer",
        description: "Optimize supplement timing for maximum absorption and effectiveness",
        supplements: [
            {
                name: "Vitamin D3",
                timing: "Morning with fat",
                reason: "Fat-soluble vitamin, supports circadian rhythm",
                conflicts: ["Magnesium (reduces absorption)"]
            },
            {
                name: "Magnesium",
                timing: "Evening, 1-2 hours before bed",
                reason: "Promotes relaxation and sleep quality",
                conflicts: ["Calcium, Zinc (compete for absorption)"]
            },
            {
                name: "Creatine",
                timing: "Post-workout or anytime",
                reason: "Timing less important than consistency",
                conflicts: ["None significant"]
            },
            {
                name: "Omega-3",
                timing: "With largest meal",
                reason: "Fat-soluble, reduces fishy aftertaste",
                conflicts: ["Blood thinners (consult doctor)"]
            },
            {
                name: "B-Complex",
                timing: "Morning with food",
                reason: "Energy support, water-soluble",
                conflicts: ["None significant"]
            },
            {
                name: "Probiotics",
                timing: "Empty stomach or with light meal",
                reason: "Survive stomach acid better",
                conflicts: ["Antibiotics (separate by 2+ hours)"]
            }
        ]
    },

    // Indian Recipe Calculator
    indianRecipeCalculator: {
        title: "Indian Recipe Nutrition Calculator",
        description: "Calculate nutrition and cost for Indian Blueprint alternatives",
        inputs: [
            { name: "servings", label: "Number of Servings", type: "number", unit: "people", default: 4 },
            { name: "recipe_type", label: "Recipe Type", type: "select", options: ["dal", "khichdi", "curry", "roti"] }
        ],
        recipes: {
            dal: {
                name: "Protein Power Dal",
                baseServings: 1,
                baseCost: 45,
                baseCalories: 420,
                protein: 18,
                fiber: 15,
                ingredients: [
                    { name: "Mixed Dal", amount: 60, unit: "g", cost: 17 },
                    { name: "Spinach", amount: 100, unit: "g", cost: 12 },
                    { name: "Spices & Oil", amount: 1, unit: "portion", cost: 16 }
                ]
            },
            khichdi: {
                name: "Golden Immunity Khichdi", 
                baseServings: 1,
                baseCost: 35,
                baseCalories: 380,
                protein: 12,
                fiber: 8,
                ingredients: [
                    { name: "Brown Rice", amount: 30, unit: "g", cost: 10 },
                    { name: "Moong Dal", amount: 30, unit: "g", cost: 12 },
                    { name: "Vegetables & Spices", amount: 1, unit: "portion", cost: 13 }
                ]
            }
        },
        calculate: (recipe, servings) => {
            const scaledIngredients = recipe.ingredients.map(ingredient => ({
                ...ingredient,
                scaledAmount: (ingredient.amount * servings).toFixed(1),
                scaledCost: (ingredient.cost * servings).toFixed(2)
            }));
            
            return {
                ingredients: scaledIngredients,
                totalCost: Math.round(recipe.baseCost * servings),
                totalCalories: recipe.baseCalories * servings,
                totalProtein: (recipe.protein * servings).toFixed(1),
                totalFiber: (recipe.fiber * servings).toFixed(1)
            };
        }
    },

    // Meal Prep Calculator
    mealPrepCalculator: {
        title: "Blueprint Meal Prep Calculator",
        description: "Scale Blueprint recipes for meal prep",
        recipes: {
            "green-giant": {
                name: "Green Giant",
                baseServings: 1,
                ingredients: [
                    { name: "Black Lentils", amount: 45, unit: "g" },
                    { name: "Broccoli", amount: 250, unit: "g" },
                    { name: "Cauliflower", amount: 150, unit: "g" },
                    { name: "Shiitake Mushrooms", amount: 50, unit: "g" },
                    { name: "Extra Virgin Olive Oil", amount: 15, unit: "ml" },
                    { name: "Hemp Seeds", amount: 1, unit: "tbsp" }
                ]
            },
            "super-veggie": {
                name: "Super Veggie",
                baseServings: 1,
                ingredients: [
                    { name: "Sweet Potato", amount: 300, unit: "g" },
                    { name: "Red Cabbage", amount: 60, unit: "g" },
                    { name: "Chickpeas", amount: 45, unit: "g" },
                    { name: "Asparagus", amount: 100, unit: "g" },
                    { name: "Baby Spinach", amount: 60, unit: "g" },
                    { name: "Avocado", amount: 50, unit: "g" }
                ]
            }
        },
        calculate: (recipe, servings) => {
            return recipe.ingredients.map(ingredient => ({
                ...ingredient,
                scaledAmount: (ingredient.amount * servings).toFixed(1)
            }));
        }
    },

    // Exercise Load Calculator
    exerciseCalculator: {
        title: "Blueprint Exercise Calculator",
        description: "Calculate optimal weights and progression for Blueprint exercises",
        exercises: [
            {
                name: "Leg Extension",
                type: "isolation",
                targetReps: "15-20",
                progression: "Increase weight when you can do 20+ reps"
            },
            {
                name: "Leg Curl",
                type: "isolation", 
                targetReps: "15-20",
                progression: "Increase weight when you can do 20+ reps"
            },
            {
                name: "Poliquin Step Up",
                type: "unilateral",
                targetReps: "10 each leg",
                progression: "Add weight vest or dumbbells"
            }
        ],
        calculateProgression: (currentWeight, currentReps, targetReps) => {
            if (currentReps >= targetReps + 2) {
                return {
                    action: "increase_weight",
                    newWeight: Math.round(currentWeight * 1.05), // 5% increase
                    message: "Time to increase weight by 5%"
                };
            } else if (currentReps < targetReps - 2) {
                return {
                    action: "decrease_weight",
                    newWeight: Math.round(currentWeight * 0.95), // 5% decrease
                    message: "Reduce weight by 5% to hit target rep range"
                };
            } else {
                return {
                    action: "maintain",
                    newWeight: currentWeight,
                    message: "Perfect! Maintain current weight"
                };
            }
        }
    },

    // Biomarker Tracker
    biomarkerTracker: {
        title: "Biomarker Progress Tracker",
        description: "Track your progress toward Blueprint biomarker targets",
        categories: {
            cardiovascular: [
                { name: "Resting Heart Rate", target: "<50 bpm", unit: "bpm", optimal: 49 },
                { name: "Blood Pressure", target: "<120/80", unit: "mmHg", optimal: "108/68" },
                { name: "VO2 Max", target: ">50", unit: "ml/kg/min", optimal: 57.8 }
            ],
            metabolic: [
                { name: "Fasting Glucose", target: "70-99", unit: "mg/dL", optimal: 82 },
                { name: "HbA1c", target: "<5.7", unit: "%", optimal: 4.9 },
                { name: "Triglycerides", target: "<150", unit: "mg/dL", optimal: 55 }
            ],
            body_composition: [
                { name: "Body Fat", target: "10-15", unit: "%", optimal: 7.7 },
                { name: "Muscle Mass", target: "Maintain/Increase", unit: "kg", optimal: "Monitor" },
                { name: "Bone Density", target: "Age-appropriate", unit: "T-score", optimal: ">-1.0" }
            ]
        },
        assessRisk: (biomarker, value) => {
            // Simple risk assessment logic
            const risks = {
                "Resting Heart Rate": { low: 50, high: 70 },
                "Fasting Glucose": { low: 70, high: 99 },
                "HbA1c": { low: 4.0, high: 5.7 }
            };
            
            if (risks[biomarker]) {
                const { low, high } = risks[biomarker];
                if (value < low) return "optimal";
                if (value <= high) return "good";
                return "needs_attention";
            }
            return "unknown";
        }
    }
};

// Blueprint Daily Checklist
export const dailyChecklist = {
    morning: [
        { task: "Measure HRV & Resting HR", time: "05:00", category: "tracking" },
        { task: "Morning supplements", time: "05:15", category: "supplements" },
        { task: "Green Giant meal", time: "06:00", category: "nutrition" },
        { task: "Red light therapy", time: "06:30", category: "recovery" },
        { task: "Exercise session", time: "07:00", category: "exercise" }
    ],
    afternoon: [
        { task: "Super Veggie meal", time: "11:00", category: "nutrition" },
        { task: "Hydration check (2L target)", time: "14:00", category: "hydration" },
        { task: "Afternoon supplements", time: "15:00", category: "supplements" }
    ],
    evening: [
        { task: "Nutty Pudding meal", time: "17:00", category: "nutrition" },
        { task: "Blue light blocking glasses", time: "19:00", category: "sleep" },
        { task: "Evening supplements", time: "20:00", category: "supplements" },
        { task: "Sleep preparation", time: "20:30", category: "sleep" }
    ]
};

// Blueprint Cost Calculator (USD and INR)
export const costCalculator = {
    usd: {
        daily: { food: 71.00, supplements: 11.43, total: 82.43 },
        monthly: { food: 2130.00, supplements: 343.00, lab_tests: 200.00, total: 2673.00 },
        annual: { food: 25565.00, supplements: 4116.00, lab_tests: 2400.00, equipment: 5000.00, total: 37081.00 }
    },
    inr: {
        daily: { food: 5893, supplements: 949, total: 6842 },
        monthly: { food: 176790, supplements: 28469, lab_tests: 16600, total: 221859 },
        annual: { food: 2121895, supplements: 341628, lab_tests: 199200, equipment: 415000, total: 3077723 }
    }
};

// Indian Diet Cost Calculator
export const indianCostCalculator = {
    daily: { food: 105, supplements: 180, total: 285 },
    monthly: { food: 3150, supplements: 5400, lab_tests: 8300, total: 16850 },
    annual: { food: 38325, supplements: 65700, lab_tests: 99600, equipment: 41500, total: 245125 }
};