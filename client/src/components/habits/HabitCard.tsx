import React, { useState } from 'react';
import type { Habit } from '../../types/habit';
import { CheckCircle, Circle, Plus, Trash, Fire } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

interface HabitCardProps {
  habit: Habit;
  onUpdate: (id: string, updates: Partial<Habit>) => void;
  onDelete: (id: string) => void;
  onIncrement: (id: string, amount: number) => void;
  onClick: () => void;
}

export default function HabitCard({
  habit,
  onUpdate,
  onDelete,
  onIncrement,
  onClick,
}: HabitCardProps) {
  
  const [showConfetti, setShowConfetti] = useState(false);
  const progressPercentage = Math.round((habit.progress / habit.goal) * 100);
  const remaining = Math.max(0, habit.goal - habit.progress);

  const getCategoryColor = (category: string) => {
    const colors = {
      Health: 'from-green-400 via-teal-300 to-emerald-500',
      Fitness: 'from-orange-400 via-pink-400 to-red-500',
      Learning: 'from-blue-400 via-cyan-300 to-indigo-500',
      Productivity: 'from-purple-400 via-fuchsia-400 to-violet-500',
    };
    return colors[category as keyof typeof colors] || 'from-gray-400 via-gray-300 to-gray-500';
  };

  const handleToggleComplete = () => {
    if (habit.type === 'simple') {
      onUpdate(habit.id, {
        completed: !habit.completed,
        progress: !habit.completed ? habit.goal : 0,
        streak: !habit.completed ? habit.streak + 1 : habit.streak,
      });
      if (!habit.completed) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
    } else {
      onClick();
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
      className={`relative rounded-2xl p-5 mb-4 shadow-lg group bg-gradient-to-br ${getCategoryColor(
        habit.category
      )} bg-opacity-40 dark:bg-opacity-40 border border-white/20 glass transition-all duration-300`}
    >
      <AnimatePresence>
        {showConfetti && <Confetti width={window.innerWidth} height={200} recycle={false} numberOfPieces={120} />}
      </AnimatePresence>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-xl text-slate-900 dark:text-white drop-shadow-sm">
          {habit.name}
        </h3>
        {habit.type === 'simple' ? (
          <button onClick={handleToggleComplete} className="focus:outline-none">
            {habit.completed ? (
              <CheckCircle weight="fill" className="text-green-400 w-7 h-7 animate-bounce" />
            ) : (
              <Circle className="text-gray-400 dark:text-gray-300 w-7 h-7 hover:text-blue-400 transition-colors" />
            )}
          </button>
        ) : (
          <button onClick={onClick} className="focus:outline-none">
            <Plus className="w-7 h-7 text-blue-400 hover:scale-110 transition-transform" />
          </button>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Progress: <span className="font-bold">{habit.progress}/{habit.goal}</span> {habit.unit} ({progressPercentage}%)
          </span>
          <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
            Remaining: {remaining} {habit.unit}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Fire className="w-5 h-5 text-orange-400 animate-pulse" />
          <span className="text-sm font-semibold text-orange-500 dark:text-orange-300">
            {habit.streak} day streak
          </span>
        </div>
      </div>
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          onClick={() => onDelete(habit.id)}
          className="p-1 rounded-full bg-white/60 dark:bg-black/40 hover:bg-red-100 dark:hover:bg-red-400 transition-colors"
          title="Delete Habit"
        >
          <Trash className="w-5 h-5 text-red-500" />
        </button>
      </div>
    </motion.div>
  );
}
