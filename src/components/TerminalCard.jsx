import React from 'react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const TerminalCard = ({ isExpanded }) => {
    const [logs, setLogs] = useState([
        { id: 1, type: 'info', message: 'System initialized successfully', timestamp: '14:32:01' },
        { id: 2, type: 'warning', message: 'High memory usage detected on server-2', timestamp: '14:32:15' },
        { id: 3, type: 'error', message: 'Failed to connect to database pool', timestamp: '14:32:28' },
        { id: 4, type: 'info', message: 'Deploying version 2.1.0 to production', timestamp: '14:33:01' },
        { id: 5, type: 'success', message: 'All health checks passed', timestamp: '14:33:12' },
    ]);

    const getLogColor = (type) => {
        switch (type) {
            case 'error': return 'text-red-400';
            case 'warning': return 'text-yellow-400';
            case 'success': return 'text-green-400';
            default: return 'text-blue-400';
        }
    };

    const getLogIcon = (type) => {
        switch (type) {
            case 'error': return '✗';
            case 'warning': return '⚠';
            case 'success': return '✓';
            default: return '→';
        }
    };

    return (
        <motion.div
            layout
            className="glass-card glass-card-hover p-6 group"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
                gridColumn: isExpanded ? 'span 2' : 'span 1',
                gridRow: isExpanded ? 'span 2' : 'span 1',
            }}
        >
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl">🖥️</span>
                    Terminal Logs
                </h3>
                {isExpanded && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/50 text-red-300 text-xs font-medium"
                    >
                        DEBUG MODE
                    </motion.div>
                )}
            </div>

            <div className="space-y-2 overflow-y-auto max-h-[400px] custom-scrollbar">
                {logs.map((log) => (
                    <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-black/20 border border-white/5 hover:border-white/20 transition-colors font-mono text-sm"
                    >
                        <span className={`${getLogColor(log.type)} font-bold`}>
                            {getLogIcon(log.type)}
                        </span>
                        <div className="flex-1">
                            <div className="flex justify-between items-start gap-2">
                                <span className={getLogColor(log.type)}>{log.message}</span>
                                <span className="text-gray-500 text-xs">{log.timestamp}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default TerminalCard;
