import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const DocCard = () => {
    const [activeDoc, setActiveDoc] = useState('quick-start');

    const docs = {
        'quick-start': {
            title: 'Quick Start Guide',
            icon: '🚀',
            content: 'Welcome to the Ops-Center! This dashboard helps you monitor and manage all aspects of your startup. Use the command bar below to switch between different modes.',
        },
        'intents': {
            title: 'Understanding Intents',
            icon: '🎯',
            content: 'The system recognizes 4 intent types: DEBUG (system issues), MARKET (content & marketing), PLAN (tasks & operations), and DEFAULT (overview mode).',
        },
        'commands': {
            title: 'Command Examples',
            icon: '⌨️',
            content: 'Try: "Show me production errors" (DEBUG), "What\'s our content schedule?" (MARKET), or "List my tasks" (PLAN).',
        },
    };

    return (
        <motion.div
            layout
            className="glass-card glass-card-hover p-6 group"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">📚</span>
                Documentation
            </h3>

            <div className="flex gap-2 mb-4">
                {Object.entries(docs).map(([key, doc]) => (
                    <motion.button
                        key={key}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveDoc(key)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeDoc === key
                            ? 'bg-indigo-500/30 border border-indigo-500/50 text-indigo-200'
                            : 'bg-black/20 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                            }`}
                    >
                        {doc.icon}
                    </motion.button>
                ))}
            </div>

            <motion.div
                key={activeDoc}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-black/20 border border-white/5"
            >
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                    <span>{docs[activeDoc].icon}</span>
                    {docs[activeDoc].title}
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                    {docs[activeDoc].content}
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4 p-3 rounded-lg bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20"
            >
                <p className="text-xs text-indigo-200 flex items-center gap-2">
                    <span>💡</span>
                    <span>Tip: The dashboard adapts based on your input patterns.</span>
                </p>
            </motion.div>
        </motion.div>
    );
};

export default DocCard;
