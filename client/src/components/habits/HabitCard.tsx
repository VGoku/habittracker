import type { Habit } from '../../types/habit';
import { CheckCircle, Circle, Plus, Trash, Fire } from '@phosphor-icons/react';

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
  const progressPercentage = Math.round((habit.progress / habit.goal) * 100);
  const remaining = Math.max(0, habit.goal - habit.progress);

  const getCategoryColor = (category: string) => {
    const colors = {
      Health: 'from-green-500 to-emerald-600',
      Fitness: 'from-orange-500 to-red-600',
      Learning: 'from-blue-500 to-indigo-600',
      Productivity: 'from-purple-500 to-violet-600',
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const handleToggleComplete = () => {
    if (habit.type === 'simple') {
      onUpdate(habit.id, {
        completed: !habit.completed,
        progress: !habit.completed ? habit.goal : 0,
        streak: !habit.completed ? habit.streak + 1 : habit.streak,
      });
    } else {
      onClick();
    }
  };

  return (
    <div
      className={`relative rounded-xl p-4 hover:shadow-lg transition-all duration-200 group bg-gradient-to-br ${getCategoryColor(
        habit.category
      )} bg-opacity-20 dark:bg-opacity-20 border border-white/20`}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg text-slate-800 dark:text-white">{habit.name}</h3>
        {habit.type === 'simple' ? (
          <button onClick={handleToggleComplete}>
            {habit.completed ? (
              <CheckCircle weight="fill" className="text-green-400 w-6 h-6" />
            ) : (
              <Circle className="text-gray-500 dark:text-gray-300 w-6 h-6" />
            )}
          </button>
        ) : (
          <button
            onClick={() => onIncrement(habit.id, 1)}
            className="text-slate-800 dark:text-white bg-white/20 hover:bg-white/30 p-1 rounded-full"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {habit.type !== 'simple' && (
        <div className="mt-2 text-slate-800 dark:text-white text-sm">
          Progress: {habit.progress}/{habit.goal} {habit.unit} ({progressPercentage}%)
          <br />
          Remaining: {remaining} {habit.unit}
        </div>
      )}

      <div className="mt-4 flex justify-between items-center">
        <div className="flex items-center gap-1 text-sm text-orange-700 dark:text-orange-200">
          <Fire className="w-4 h-4" /> {habit.streak} day streak
        </div>
        <button
          onClick={() => onDelete(habit.id)}
          className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500"
        >
          <Trash className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
