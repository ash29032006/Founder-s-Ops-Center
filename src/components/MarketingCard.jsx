import React from 'react';
import { motion } from 'framer-motion';

const MarketingCard = ({ isExpanded }) => {
    const contentCalendar = [
        { id: 1, title: 'Product Launch Tweet', date: 'Jan 30', status: 'scheduled', color: 'bg-blue-500' },
        { id: 2, title: 'Blog Post: AI Trends', date: 'Feb 1', status: 'draft', color: 'bg-purple-500' },
        { id: 3, title: 'LinkedIn Article', date: 'Feb 3', status: 'in-review', color: 'bg-pink-500' },
        { id: 4, title: 'Newsletter Campaign', date: 'Feb 5', status: 'scheduled', color: 'bg-green-500' },
    ];

    const getStatusBadge = (status) => {
        const styles = {
            scheduled: 'bg-green-500/20 text-green-300 border-green-500/50',
            draft: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            'in-review': 'bg-blue-500/20 text-blue-300 border-blue-500/50',
        };
        return styles[status] || '';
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
                    <span className="text-2xl">📢</span>
                    Content Calendar
                </h3>
                {isExpanded && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/50 text-blue-300 text-xs font-medium"
                    >
                        MARKET MODE
                    </motion.div>
                )}
            </div>

            <div className="space-y-3">
                {contentCalendar.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative overflow-hidden rounded-xl bg-black/20 border border-white/5 hover:border-white/20 transition-all group/item"
                    >
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${item.color}`} />
                        <div className="p-4 pl-5">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-white group-hover/item:text-blue-300 transition-colors">
                                    {item.title}
                                </h4>
                                <span className="text-xs text-gray-400">{item.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusBadge(item.status)}`}>
                                    {item.status}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {isExpanded && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 w-full py-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 font-medium hover:bg-blue-500/20 hover:border-blue-500/50 transition-all"
                >
                    + Add New Content
                </motion.button>
            )}
        </motion.div>
    );
};

export default MarketingCard;
