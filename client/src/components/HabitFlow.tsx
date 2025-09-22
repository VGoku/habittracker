import { useState, useEffect } from 'react';
import { Plus } from '@phosphor-icons/react';
import ThemeToggle from './ui/ThemeToggle';
import Stats from './habits/Stats';
import HabitList from './habits/HabitList';
import AddHabitModal from './habits/AddHabitModal';
import ProgressModal from './habits/ProgressModal';
import type { Habit } from '../types/habit';

const SAMPLE_HABITS: Habit[] = [
  {
    id: '1',
    name: 'Drink Water',
    category: 'Health',
    type: 'counter',
    goal: 8,
    progress: 3,
    unit: 'glasses',
    streak: 7,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Read',
    category: 'Learning',
    type: 'duration',
    goal: 30,
    progress: 15,
    unit: 'minutes',
    streak: 12,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Exercise',
    category: 'Fitness',
    type: 'simple',
    goal: 1,
    progress: 1,
    unit: 'session',
    streak: 5,
    completed: true,
    createdAt: new Date().toISOString(),
  },
];

export default function HabitFlow() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : SAMPLE_HABITS;
  });
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    requestAnimationFrame(() => {
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
  }, [isDarkMode]);

  const addHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'progress' | 'completed' | 'streak'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: Date.now().toString(),
      progress: 0,
      completed: false,
      streak: 0,
      createdAt: new Date().toISOString(),
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    setHabits(prev => prev.map(habit => 
      habit.id === id ? { ...habit, ...updates } : habit
    ));
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== id));
  };

  const incrementProgress = (id: string, amount: number) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const newProgress = Math.min(habit.progress + amount, habit.goal);
        const wasCompleted = habit.completed;
        const isNowCompleted = newProgress >= habit.goal;
        
        return {
          ...habit,
          progress: newProgress,
          completed: isNowCompleted,
          streak: isNowCompleted && !wasCompleted ? habit.streak + 1 : habit.streak
        };
      }
      return habit;
    }));
  };

  const completedHabits = habits.filter(h => h.completed).length;
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-slate-900 text-white' 
        : 'bg-gray-50 text-gray-800'
    }`}>
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-md">
        <div className="max-w-lg mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">
              HabitFlow
            </h1>
          </div>
          <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
        </div>
      </header>

      <main className="w-full max-w-lg mx-auto px-4 py-8 space-y-10">
        {/* Stats */}
        <section>
          <Stats
            completedHabits={completedHabits}
            totalHabits={totalHabits}
            completionRate={completionRate}
            habits={habits}
          />
        </section>

        {/* Add Habit Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full p-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group"
        >
          <div className="flex items-center justify-center gap-4">
            <Plus weight="bold" className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-bold text-xl">Add New Habit</span>
          </div>
        </button>

        {/* Habits List */}
        <section>
          <HabitList
            habits={habits}
            onUpdate={updateHabit}
            onDelete={deleteHabit}
            onIncrement={incrementProgress}
            onHabitClick={setSelectedHabit}
            onAddHabit={() => setShowAddModal(true)}
          />
        </section>
      </main>

      {/* Modals */}
      {showAddModal && (
        <AddHabitModal
          onClose={() => setShowAddModal(false)}
          onAdd={addHabit}
        />
      )}

      {selectedHabit && (
        <ProgressModal
          habit={selectedHabit}
          onClose={() => setSelectedHabit(null)}
          onUpdate={updateHabit}
        />
      )}
    </div>
  );
}
