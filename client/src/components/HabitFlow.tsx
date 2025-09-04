// import React, { useState, useEffect } from 'react';
// import { Plus } from '@phosphor-icons/react';
// import Header from './ui/Header';
// import ThemeToggle from './ui/ThemeToggle';
// import Stats from './habits/Stats';
// import HabitList from './habits/HabitList';
// import AddHabitModal from './habits/AddHabitModal';
// import ProgressModal from './habits/ProgressModal';
// import type { Habit } from '../types/habit';

// const SAMPLE_HABITS: Habit[] = [
//   {
//     id: '1',
//     name: 'Drink Water',
//     category: 'Health',
//     type: 'counter',
//     goal: 8,
//     progress: 3,
//     unit: 'glasses',
//     streak: 7,
//     completed: false,
//     createdAt: new Date().toISOString(),
//   },
//   {
//     id: '2',
//     name: 'Read',
//     category: 'Learning',
//     type: 'duration',
//     goal: 30,
//     progress: 15,
//     unit: 'minutes',
//     streak: 12,
//     completed: false,
//     createdAt: new Date().toISOString(),
//   },
//   {
//     id: '3',
//     name: 'Exercise',
//     category: 'Fitness',
//     type: 'simple',
//     goal: 1,
//     progress: 1,
//     unit: 'session',
//     streak: 5,
//     completed: true,
//     createdAt: new Date().toISOString(),
//   },
// ];

// export default function HabitFlow() {
//   const [habits, setHabits] = useState<Habit[]>(() => {
//     const saved = localStorage.getItem('habits');
//     return saved ? JSON.parse(saved) : SAMPLE_HABITS;
//   });
  
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const saved = localStorage.getItem('theme');
//     if (saved) return saved === 'dark';
//     return window.matchMedia('(prefers-color-scheme: dark)').matches;
//   });
  
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

//   useEffect(() => {
//     localStorage.setItem('habits', JSON.stringify(habits));
//   }, [habits]);

//   useEffect(() => {
//     localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
//     if (isDarkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [isDarkMode]);

//   const addHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'progress' | 'completed' | 'streak'>) => {
//     const newHabit: Habit = {
//       ...habitData,
//       id: Date.now().toString(),
//       progress: 0,
//       completed: false,
//       streak: 0,
//       createdAt: new Date().toISOString(),
//     };
//     setHabits(prev => [...prev, newHabit]);
//   };

//   const updateHabit = (id: string, updates: Partial<Habit>) => {
//     setHabits(prev => prev.map(habit => 
//       habit.id === id ? { ...habit, ...updates } : habit
//     ));
//   };

//   const deleteHabit = (id: string) => {
//     setHabits(prev => prev.filter(habit => habit.id !== id));
//   };

//   const incrementProgress = (id: string, amount: number) => {
//     setHabits(prev => prev.map(habit => {
//       if (habit.id === id) {
//         const newProgress = Math.min(habit.progress + amount, habit.goal);
//         const wasCompleted = habit.completed;
//         const isNowCompleted = newProgress >= habit.goal;
        
//         return {
//           ...habit,
//           progress: newProgress,
//           completed: isNowCompleted,
//           streak: isNowCompleted && !wasCompleted ? habit.streak + 1 : habit.streak
//         };
//       }
//       return habit;
//     }));
//   };

//   const completedHabits = habits.filter(h => h.completed).length;
//   const totalHabits = habits.length;
//   const completionRate = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${
//       isDarkMode 
//         ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-800' 
//         : 'bg-gradient-to-br from-blue-50 via-indigo-50/50 to-purple-50'
//     }`}>
//       {/* Header */}
//       <div className="glass sticky top-0 z-40 px-4 py-3">
//         <div className="max-w-md mx-auto flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
//               <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
//               </svg>
//             </div>
//             <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               HabitFlow
//             </h1>
//           </div>
          
//           <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
//         </div>
//       </div>

//       <div className="max-w-md mx-auto px-4 py-6 space-y-6">
//         {/* Stats */}
//         <Stats 
//           completedHabits={completedHabits}
//           totalHabits={totalHabits}
//           completionRate={completionRate}
//           habits={habits}
//         />

//         {/* Add Habit Button */}
//         <button
//           onClick={() => setShowAddModal(true)}
//           className="w-full p-4 glass rounded-xl border-dashed border-2 border-blue-300/50 dark:border-purple-400/50 hover:border-blue-400 dark:hover:border-purple-400 transition-all duration-200 group"
//         >
//           <div className="flex items-center justify-center gap-3">
//             <Plus weight="bold" className="w-6 h-6 text-blue-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
//             <span className="font-semibold text-blue-700 dark:text-purple-300">Add New Habit</span>
//           </div>
//         </button>

//         {/* Habits List */}
//         <HabitList
//           habits={habits}
//           onUpdate={updateHabit}
//           onDelete={deleteHabit}
//           onIncrement={incrementProgress}
//           onHabitClick={setSelectedHabit}
//           onAddHabit={() => setShowAddModal(true)}
//         />
//       </div>

//       {/* Modals */}
//       {showAddModal && (
//         <AddHabitModal
//           onClose={() => setShowAddModal(false)}
//           onAdd={addHabit}
//         />
//       )}

//       {selectedHabit && (
//         <ProgressModal
//           habit={selectedHabit}
//           onClose={() => setSelectedHabit(null)}
//           onUpdate={updateHabit}
//         />
//       )}
//     </div>
//   );
// }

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
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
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
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-800' 
        : 'bg-gradient-to-br from-slate-100 via-gray-100 to-stone-100'
    }`}>
      {/* Header */}
      <div className="glass sticky top-0 z-40 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              HabitFlow
            </h1>
          </div>
          
          <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <Stats 
          completedHabits={completedHabits}
          totalHabits={totalHabits}
          completionRate={completionRate}
          habits={habits}
        />

        {/* Add Habit Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full p-4 glass rounded-xl border-dashed border-2 border-blue-300/50 dark:border-purple-400/50 hover:border-blue-400 dark:hover:border-purple-400 transition-all duration-200 group"
        >
          <div className="flex items-center justify-center gap-3">
            <Plus weight="bold" className="w-6 h-6 text-blue-500 dark:text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-blue-600 dark:text-purple-300">Add New Habit</span>
          </div>
        </button>

        {/* Habits List */}
        <HabitList
          habits={habits}
          onUpdate={updateHabit}
          onDelete={deleteHabit}
          onIncrement={incrementProgress}
          onHabitClick={setSelectedHabit}
          onAddHabit={() => setShowAddModal(true)}
        />
      </div>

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
