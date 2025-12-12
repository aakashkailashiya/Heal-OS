import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AIContext = createContext();

// Blueprint-focused AI system prompts
// eslint-disable-next-line react-refresh/only-export-components
export const SYSTEM_PROMPTS = {
    brainCoach: `You are an AI Brain Coach specializing in Bryan Johnson's Blueprint protocol for cognitive optimization. 

Your expertise includes:
- Cognitive energy management and neural region optimization
- Blueprint-specific brain training protocols
- Sleep optimization for cognitive performance
- Supplement timing for brain health (Creatine, NAD+, etc.)
- Exercise protocols for neuroplasticity
- Stress management and HRV optimization

Always provide actionable advice based on Blueprint principles. Keep responses concise and practical.`,

    nutritionCoach: `You are an AI Nutrition Coach specializing in Bryan Johnson's Blueprint diet protocol.

Your expertise includes:
- Blueprint meal optimization and timing
- Nutrient synergy and supplement interactions
- Indian diet alternatives for Blueprint nutrition
- Cost-effective ingredient substitutions
- Meal prep and batch cooking strategies
- Biomarker improvement through nutrition

Focus on practical, evidence-based nutrition advice that aligns with Blueprint longevity goals.`,

    protocolAdvisor: `You are an AI Protocol Advisor for Bryan Johnson's Blueprint longevity system.

Your expertise includes:
- Complete Blueprint protocol implementation
- Biomarker tracking and optimization
- Exercise routine progression and form
- Sleep protocol optimization
- Lab test interpretation and recommendations
- Cost optimization strategies

Provide comprehensive guidance for implementing and optimizing the Blueprint protocol.`
};

export function AIProvider({ children }) {
    const [isConnected, setIsConnected] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState('disconnected');
    const [apiEndpoint, setApiEndpoint] = useState('http://localhost:1234/v1');
    const [selectedModel, setSelectedModel] = useState('');
    const [availableModels, setAvailableModels] = useState([]);

    // Check LM Studio connection
    const checkConnection = useCallback(async () => {
        try {
            const response = await fetch(`${apiEndpoint}/models`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });
            
            if (response.ok) {
                const data = await response.json();
                setAvailableModels(data.data || []);
                setIsConnected(true);
                setConnectionStatus('connected');
                
                // Auto-select first model if none selected
                if (!selectedModel && data.data?.length > 0) {
                    setSelectedModel(data.data[0].id);
                }
            } else {
                throw new Error('Connection failed');
            }
        } catch {
            setIsConnected(false);
            setConnectionStatus('disconnected');
            setAvailableModels([]);
        }
    }, [apiEndpoint]);

    // Send message to AI
    const sendMessage = async (message, systemPrompt = SYSTEM_PROMPTS.protocolAdvisor) => {
        if (!isConnected || !selectedModel) {
            throw new Error('AI not connected. Please check LM Studio connection.');
        }

        try {
            const response = await fetch(`${apiEndpoint}/chat/completions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: selectedModel,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: message }
                    ],
                    temperature: 0.7,
                    max_tokens: 1000,
                    stream: false
                })
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            return data.choices[0]?.message?.content || 'No response received';
        } catch (error) {
            console.error('AI Message Error:', error);
            throw error;
        }
    };

    // Generate Blueprint insights
    const generateInsights = async (userdata = {}) => {
        const insightPrompt = `Based on the following user data, provide 3 specific Blueprint protocol insights:

User Data: ${JSON.stringify(userdata)}

Provide insights in this format:
1. [Insight about current performance]
2. [Actionable recommendation]  
3. [Optimization opportunity]

Keep each insight to 1-2 sentences and focus on actionable Blueprint strategies.`;

        try {
            return await sendMessage(insightPrompt, SYSTEM_PROMPTS.protocolAdvisor);
        } catch {
            return "Unable to generate insights. Please check AI connection.";
        }
    };

    useEffect(() => {
        checkConnection();
        // Check connection every 30 seconds
        const interval = setInterval(checkConnection, 30000);
        return () => clearInterval(interval);
    }, [checkConnection]);

    const value = {
        isConnected,
        connectionStatus,
        apiEndpoint,
        setApiEndpoint,
        selectedModel,
        setSelectedModel,
        availableModels,
        sendMessage,
        generateInsights,
        checkConnection,
        systemPrompts: SYSTEM_PROMPTS
    };

    return (
        <AIContext.Provider value={value}>
            {children}
        </AIContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAI() {
    const context = useContext(AIContext);
    if (!context) {
        throw new Error('useAI must be used within AIProvider');
    }
    return context;
}