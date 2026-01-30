import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const TaskListCard = ({ isExpanded }) => {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Review Q1 metrics', completed: false, priority: 'high' },
        { id: 2, title: 'Update investor deck', completed: true, priority: 'medium' },
        { id: 3, title: 'Schedule team standup', completed: false, priority: 'high' },
        { id: 4, title: 'Finalize product roadmap', completed: false, priority: 'critical' },
        { id: 5, title: 'Review legal agreements', completed: false, priority: 'medium' },
    ]);

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'critical': return 'text-red-400 border-red-500/50 bg-red-500/10';
            case 'high': return 'text-orange-400 border-orange-500/50 bg-orange-500/10';
            case 'medium': return 'text-yellow-400 border-yellow-500/50 bg-yellow-500/10';
            default: return 'text-gray-400 border-gray-500/50 bg-gray-500/10';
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
                    <span className="text-2xl">✓</span>
                    Operations Tasks
                </h3>
                {isExpanded && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/50 text-green-300 text-xs font-medium"
                    >
                        PLAN MODE
                    </motion.div>
                )}
            </div>

            <div className="space-y-2">
                {tasks.map((task, index) => (
                    <motion.div
                        key={task.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/20 transition-all cursor-pointer ${task.completed ? 'opacity-50' : ''
                            }`}
                        onClick={() => toggleTask(task.id)}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${task.completed
                                ? 'bg-green-500 border-green-500'
                                : 'border-white/30 hover:border-white/50'
                                }`}>
                                {task.completed && (
                                    <motion.svg
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-3 h-3 text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </motion.svg>
                                )}
                            </div>

                            <div className="flex-1">
                                <p className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                                    {task.title}
                                </p>
                            </div>

                            <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {isExpanded && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 w-full py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300 font-medium hover:bg-green-500/20 hover:border-green-500/50 transition-all"
                >
                    + Add New Task
                </motion.button>
            )}
        </motion.div>
    );
};

export default TaskListCard;
