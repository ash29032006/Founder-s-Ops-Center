import React from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import TerminalCard from './components/TerminalCard';
import MarketingCard from './components/MarketingCard';
import TaskListCard from './components/TaskListCard';
import MetricsCard from './components/MetricsCard';
import DocCard from './components/DocCard';
import CommandBar from './components/CommandBar';
import './index.css';

function App() {
    const [activeIntent, setActiveIntent] = useState('DEFAULT');

    // Mock intent classification function
    const handleIntent = (input) => {
        const lowerInput = input.toLowerCase();

        // Simple keyword-based classification (in production, this would use Gemini API)
        if (lowerInput.includes('error') || lowerInput.includes('bug') ||
            lowerInput.includes('debug') || lowerInput.includes('log') ||
            lowerInput.includes('crash') || lowerInput.includes('production')) {
            setActiveIntent('DEBUG');
        } else if (lowerInput.includes('market') || lowerInput.includes('content') ||
            lowerInput.includes('campaign') || lowerInput.includes('social') ||
            lowerInput.includes('post') || lowerInput.includes('newsletter')) {
            setActiveIntent('MARKET');
        } else if (lowerInput.includes('task') || lowerInput.includes('plan') ||
            lowerInput.includes('todo') || lowerInput.includes('schedule') ||
            lowerInput.includes('roadmap') || lowerInput.includes('operation')) {
            setActiveIntent('PLAN');
        } else {
            setActiveIntent('DEFAULT');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    // Define grid layout based on active intent
    const getGridLayout = () => {
        switch (activeIntent) {
            case 'DEBUG':
                return 'grid-cols-3 grid-rows-3';
            case 'MARKET':
                return 'grid-cols-3 grid-rows-3';
            case 'PLAN':
                return 'grid-cols-3 grid-rows-3';
            default:
                return 'grid-cols-3 grid-rows-3';
        }
    };

    return (
        <div className="animated-mesh-bg min-h-screen pb-32 pt-8 px-8">
            {/* Header */}
            <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="mb-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                                Founder's Ops-Center
                            </h1>
                            <p className="text-gray-400 mt-2">
                                Your intelligent command center for startup operations
                            </p>
                        </div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: "spring" }}
                            className="glass-card px-4 py-2"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm text-gray-300">All Systems Operational</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.header>

            {/* Bento Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="max-w-7xl mx-auto"
            >
                <motion.div
                    layout
                    className={`grid ${getGridLayout()} gap-6 auto-rows-[200px]`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    {/* Adaptive Grid Items */}
                    <TerminalCard isExpanded={activeIntent === 'DEBUG'} />
                    <MarketingCard isExpanded={activeIntent === 'MARKET'} />
                    <TaskListCard isExpanded={activeIntent === 'PLAN'} />
                    <MetricsCard />
                    <DocCard />
                </motion.div>
            </motion.div>

            {/* Command Bar */}
            <CommandBar onSubmit={handleIntent} currentIntent={activeIntent} />

            {/* Background Decorative Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <motion.div
                    className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.5, 0.3, 0.5],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>
        </div>
    );
}

export default App;
