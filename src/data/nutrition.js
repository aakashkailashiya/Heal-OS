export const nutrients = [
    {
        id: "vit-d",
        name: "Vitamin D",
        role: "Immune System, Bone Health, Mood",
        sources: ["Sunlight", "Fatty Fish", "Fortified Foods"],
        synergy: ["Vitamin K2 (Calcium Transport)", "Magnesium (Activation)"],
        antagonist: ["Vitamin A (High Doses competition)"]
    },
    {
        id: "iron",
        name: "Iron",
        role: "Oxygen Transport, Energy",
        sources: ["Red Meat", "Spinach", "Lentils"],
        synergy: ["Vitamin C (Increases absorption by 3x)", "Copper"],
        antagonist: ["Calcium", "Zinc", "Polyphenols (Tea/Coffee)"]
    },
    {
        id: "turmeric",
        name: "Turmeric (Curcumin)",
        role: "Anti-inflammatory",
        sources: ["Turmeric Root", "Powder"],
        synergy: ["Black Pepper (Piperine increases absorption by 2000%)", "Fat source"],
        antagonist: []
    },
    {
        id: "magnesium",
        name: "Magnesium",
        role: "Muscle/Nerve Function, Sleep",
        sources: ["Nuts", "Seeds", "Dark Chocolate"],
        synergy: ["Vitamin B6 (Cellular uptake)", "Vitamin D"],
        antagonist: ["Calcium (Compete for absorption if high doses)"]
    }
];

export const synergyPairs = [
    { pair: "Vit D + K2", benefit: "Ensures calcium goes to bones, not arteries." },
    { pair: "Iron + Vit C", benefit: "Converts plant iron (non-heme) into absorbable form." },
    { pair: "Turmeric + Pepper", benefit: "Blocks liver metabolism of curcumin for systemic effect." },
    { pair: "Green Tea + Lemon", benefit: "Stabilizes catechins (antioxidants) for better absorption." }
];
