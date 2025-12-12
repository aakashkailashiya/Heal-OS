import { useState, useRef, useEffect } from 'react';
import { useAI } from '../../context/AIContext';
import { 
    PaperAirplaneIcon, 
    ExclamationTriangleIcon,
    SparklesIcon,
    UserIcon,
    CpuChipIcon
} from '@heroicons/react/24/solid';
import { clsx } from 'clsx';

export default function AIChat({ 
    systemPrompt, 
    placeholder = "Ask about Blueprint protocol optimization...",
    className = "",
    height = "h-full"
}) {
    const { isConnected, sendMessage, connectionStatus } = useAI();
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: 'Hello! I\'m your Blueprint AI coach. Ask me about protocol optimization, biomarker improvement, or any health questions related to Bryan Johnson\'s Blueprint system.',
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading || !isConnected) return;

        const userMessage = {
            role: 'user',
            content: inputMessage.trim(),
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        try {
            const response = await sendMessage(inputMessage.trim(), systemPrompt);
            
            const aiMessage = {
                role: 'assistant',
                content: response,
                timestamp: new Date()
            };
            
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage = {
                role: 'assistant',
                content: `Sorry, I encountered an error: ${error.message}. Please check your LM Studio connection.`,
                timestamp: new Date(),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    const quickPrompts = [
        "How can I optimize my sleep for better biomarkers?",
        "What's the best timing for Blueprint supplements?",
        "How to reduce biological age through diet?",
        "Indian alternatives for Blueprint meals?"
    ];

    const handleQuickPrompt = (prompt) => {
        setInputMessage(prompt);
        inputRef.current?.focus();
    };

    return (
        <div className={clsx("flex flex-col bg-blueprint-card/60 backdrop-blur-md border border-white/10 rounded-2xl", height, className)}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-blueprint-primary" />
                    <h3 className="font-bold text-white">Blueprint AI Coach</h3>
                </div>
                <div className="flex items-center gap-2">
                    <div className={clsx(
                        "w-2 h-2 rounded-full",
                        isConnected ? "bg-green-400" : "bg-red-400"
                    )}></div>
                    <span className="text-xs text-gray-400">
                        {connectionStatus === 'connected' ? 'Online' : 'Offline'}
                    </span>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={clsx(
                            "flex gap-3",
                            message.role === 'user' ? "justify-end" : "justify-start"
                        )}
                    >
                        {message.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-full bg-blueprint-primary/20 flex items-center justify-center flex-shrink-0">
                                <CpuChipIcon className="w-4 h-4 text-blueprint-primary" />
                            </div>
                        )}
                        
                        <div className={clsx(
                            "max-w-[80%] p-3 rounded-2xl",
                            message.role === 'user' 
                                ? "bg-blueprint-primary text-white ml-auto" 
                                : message.isError
                                    ? "bg-red-500/10 border border-red-500/20 text-red-200"
                                    : "bg-white/5 border border-white/10 text-gray-100"
                        )}>
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <span className="text-xs opacity-60 mt-2 block">
                                {message.timestamp.toLocaleTimeString()}
                            </span>
                        </div>

                        {message.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                <UserIcon className="w-4 h-4 text-gray-300" />
                            </div>
                        )}
                    </div>
                ))}
                
                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-blueprint-primary/20 flex items-center justify-center">
                            <CpuChipIcon className="w-4 h-4 text-blueprint-primary" />
                        </div>
                        <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-blueprint-primary rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-blueprint-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-blueprint-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
                <div className="px-4 pb-2">
                    <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                    <div className="flex flex-wrap gap-2">
                        {quickPrompts.map((prompt, index) => (
                            <button
                                key={index}
                                onClick={() => handleQuickPrompt(prompt)}
                                className="text-xs px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-300 hover:text-white transition-colors"
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10">
                {!isConnected && (
                    <div className="flex items-center gap-2 mb-3 p-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                        <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400" />
                        <span className="text-xs text-yellow-200">
                            AI offline. Start LM Studio to enable chat.
                        </span>
                    </div>
                )}
                
                <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder={isConnected ? placeholder : "AI offline - start LM Studio"}
                        disabled={!isConnected || isLoading}
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blueprint-primary/50 focus:border-blueprint-primary disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    />
                    <button
                        type="submit"
                        disabled={!isConnected || isLoading || !inputMessage.trim()}
                        className="px-3 py-2 bg-blueprint-primary hover:bg-blueprint-primary/90 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                        <PaperAirplaneIcon className="w-4 h-4 text-white" />
                    </button>
                </form>
            </div>
        </div>
    );
}