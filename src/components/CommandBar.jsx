import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const CommandBar = ({ onSubmit, currentIntent }) => {
    const [input, setInput] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onSubmit(input);
            setInput('');
        }
    };

    const getConfidenceColor = () => {
        switch (currentIntent) {
            case 'DEBUG': return 'bg-red-500';
            case 'MARKET': return 'bg-blue-500';
            case 'PLAN': return 'bg-green-500';
            default: return 'bg-purple-500';
        }
    };

    const getIntentLabel = () => {
        switch (currentIntent) {
            case 'DEBUG': return 'Debugging';
            case 'MARKET': return 'Marketing';
            case 'PLAN': return 'Planning';
            default: return 'Ready';
        }
    };

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4 z-50"
        >
            <form onSubmit={handleSubmit}>
                <div
                    className={`glass-card p-2 transition-all duration-300 ${isFocused ? 'ring-2 ring-white/30 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : ''
                        }`}
                >
                    <div className="flex items-center gap-3">
                        {/* Confidence Indicator */}
                        <div className="relative flex items-center gap-2 px-3">
                            <motion.div
                                className={`w-2 h-2 rounded-full ${getConfidenceColor()}`}
                                animate={{
                                    boxShadow: [
                                        `0 0 0 0 ${getConfidenceColor().replace('bg-', 'rgba(').replace('-500', ', 0.7)')}`,
                                        `0 0 0 8px rgba(255, 255, 255, 0)`,
                                    ],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <span className="text-xs text-gray-400 font-medium hidden sm:block">
                                {getIntentLabel()}
                            </span>
                        </div>

                        {/* Input Field */}
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            placeholder="Ask anything... (e.g., 'I'm seeing errors in production logs')"
                            className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 text-sm py-3"
                        />

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${input.trim()
                                ? 'bg-white text-slate-900 hover:bg-gray-100'
                                : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                }`}
                            disabled={!input.trim()}
                        >
                            <span className="hidden sm:inline">Send</span>
                            <span className="sm:hidden">→</span>
                        </motion.button>
                    </div>
                </div>
            </form>

            {/* Quick Actions */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-2 mt-3 justify-center"
            >
                {[
                    { label: '🐛 Debug', intent: 'DEBUG' },
                    { label: '📢 Market', intent: 'MARKET' },
                    { label: '✓ Plan', intent: 'PLAN' },
                ].map((action) => (
                    <motion.button
                        key={action.intent}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSubmit(`Switch to ${action.intent.toLowerCase()} mode`)}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all"
                    >
                        {action.label}
                    </motion.button>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default CommandBar;
