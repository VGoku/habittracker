import { X, Plus, Minus, Fire } from '@phosphor-icons/react';
import type { Habit } from '../../types/habit';

interface ProgressModalProps {
  habit: Habit;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Habit>) => void;
}

export default function ProgressModal({ habit, onClose, onUpdate }: ProgressModalProps) {
  const progressPercentage = Math.round((habit.progress / habit.goal) * 100);
  const remaining = Math.max(0, habit.goal - habit.progress);

  const getCategoryColor = (category: string) => {
    const colors = {
      Health: 'from-green-500 to-emerald-600',
      Fitness: 'from-orange-500 to-red-600',
      Learning: 'from-blue-500 to-indigo-600',
      Productivity: 'from-purple-500 to-violet-600'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const handleProgressChange = (amount: number) => {
    const newProgress = Math.max(0, Math.min(habit.goal, habit.progress + amount));
    const wasCompleted = habit.completed;
    const isNowCompleted = newProgress >= habit.goal;
    
    onUpdate(habit.id, {
      progress: newProgress,
      completed: isNowCompleted,
      streak: isNowCompleted && !wasCompleted ? habit.streak + 1 : habit.streak
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass w-full max-w-sm rounded-2xl">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${getCategoryColor(habit.category)}`} />
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{habit.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
            >
              <X weight="bold" className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
          
          {habit.streak > 0 && (
            <div className="flex items-center gap-2 mt-2">
              <Fire weight="fill" className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-600 dark:text-orange-400">
                {habit.streak} day streak!
              </span>
            </div>
          )}
        </div>

        <div className="p-6 space-y-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
              {habit.progress} / {habit.goal}
            </div>
            <div className="text-slate-500 dark:text-slate-400">
              {habit.unit}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-300">Progress</span>
              <span className="font-semibold text-slate-800 dark:text-white">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
              <div 
                className={`bg-gradient-to-r ${getCategoryColor(habit.category)} h-3 rounded-full transition-all duration-500`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              />
            </div>
            {remaining > 0 && (
              <div className="text-sm text-center text-slate-500 dark:text-slate-400">
                {remaining} {habit.unit} left to complete
              </div>
            )}
          </div>

          {habit.type !== 'simple' && (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => handleProgressChange(-1)}
                  disabled={habit.progress <= 0}
                  className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Minus className="w-5 h-5" />
                </button>
                
                <div className="text-2xl font-bold text-slate-800 dark:text-white min-w-[60px] text-center">
                  {habit.progress}
                </div>
                
                <button
                  onClick={() => handleProgressChange(1)}
                  disabled={habit.progress >= habit.goal}
                  className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 text-green-600 dark:text-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleProgressChange(1)}
                  disabled={habit.progress >= habit.goal}
                  className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  +1
                </button>
                {habit.goal >= 5 && (
                  <button
                    onClick={() => handleProgressChange(5)}
                    disabled={habit.progress >= habit.goal}
                    className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-purple-600 dark:text-purple-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    +5
                  </button>
                )}
                {habit.goal >= 10 && (
                  <button
                    onClick={() => handleProgressChange(10)}
                    disabled={habit.progress >= habit.goal}
                    className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 text-green-600 dark:text-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    +10
                  </button>
                )}
              </div>
            </div>
          )}

          {habit.completed && (
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-green-600 dark:text-green-400 font-medium">
                Goal completed! 🎉
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
