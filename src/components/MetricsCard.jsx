import React from 'react';
import { motion } from 'framer-motion';

const MetricsCard = () => {
    const metrics = [
        {
            id: 1,
            label: 'Revenue',
            value: '$124.5K',
            change: '+12.5%',
            trend: 'up',
            data: [30, 40, 35, 50, 49, 60, 70, 91, 85, 95, 100],
            color: '#10b981'
        },
        {
            id: 2,
            label: 'Active Users',
            value: '8,429',
            change: '+8.2%',
            trend: 'up',
            data: [20, 35, 30, 45, 55, 50, 65, 70, 75, 80, 85],
            color: '#3b82f6'
        },
        {
            id: 3,
            label: 'API Calls',
            value: '1.2M',
            change: '-2.4%',
            trend: 'down',
            data: [90, 85, 80, 75, 70, 72, 68, 65, 60, 58, 55],
            color: '#ef4444'
        },
        {
            id: 4,
            label: 'Conversion',
            value: '3.24%',
            change: '+0.8%',
            trend: 'up',
            data: [10, 15, 12, 18, 22, 25, 23, 28, 32, 35, 38],
            color: '#8b5cf6'
        },
    ];

    const Sparkline = ({ data, color }) => {
        const width = 100;
        const height = 40;
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min;

        const points = data.map((value, index) => {
            const x = (index / (data.length - 1)) * width;
            const y = height - ((value - min) / range) * height;
            return `${x},${y}`;
        }).join(' ');

        return (
            <svg width={width} height={height} className="overflow-visible">
                <defs>
                    <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <motion.polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                />
                <motion.polygon
                    fill={`url(#gradient-${color})`}
                    points={`0,${height} ${points} ${width},${height}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                />
            </svg>
        );
    };

    return (
        <motion.div
            layout
            className="glass-card glass-card-hover p-6 group"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Key Metrics
            </h3>

            <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => (
                    <motion.div
                        key={metric.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/20 transition-all"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-xs text-gray-400 mb-1">{metric.label}</p>
                                <p className="text-xl font-bold text-white">{metric.value}</p>
                            </div>
                            <span
                                className={`text-xs font-medium px-2 py-1 rounded-md ${metric.trend === 'up'
                                    ? 'bg-green-500/20 text-green-300'
                                    : 'bg-red-500/20 text-red-300'
                                    }`}
                            >
                                {metric.change}
                            </span>
                        </div>
                        <div className="mt-2">
                            <Sparkline data={metric.data} color={metric.color} />
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default MetricsCard;
