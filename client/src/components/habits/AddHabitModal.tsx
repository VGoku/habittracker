// // client/src/components/habits/AddHabitModal.tsx

// import React, { useState, FormEvent } from 'react';
// import { X, Target, CheckCircle, Heart } from '@phosphor-icons/react';
// import type { Habit } from '../../types/habit';

// interface AddHabitModalProps {
//   onClose: () => void;
//   onAdd: (habit: Omit<Habit, 'id' | 'createdAt' | 'progress' | 'completed' | 'streak'>) => void;
// }

// type Suggestion = {
//   name: string;
//   goal: number;
//   unit: string;
//   type: 'simple' | 'counter' | 'duration';
//   icon: React.ElementType;
// };

// const HABIT_SUGGESTIONS: Record<string, Suggestion[]> = {
//   Health: [
//     { name: 'Drink Water', goal: 8, unit: 'glasses', type: 'counter', icon: Target },
//     { name: 'Take Vitamins', goal: 1, unit: 'dose', type: 'simple', icon: Heart },
//     { name: 'Meditate', goal: 10, unit: 'minutes', type: 'duration', icon: Target },
//   ],
//   Fitness: [
//     { name: 'Exercise', goal: 30, unit: 'minutes', type: 'duration', icon: Target },
//     { name: 'Walk', goal: 10000, unit: 'steps', type: 'counter', icon: Target },
//     { name: 'Stretching', goal: 15, unit: 'minutes', type: 'duration', icon: Heart },
//   ],
//   Learning: [
//     { name: 'Read', goal: 30, unit: 'minutes', type: 'duration', icon: Target },
//     { name: 'Practice Language', goal: 20, unit: 'minutes', type: 'duration', icon: Target },
//     { name: 'Online Course', goal: 1, unit: 'lesson', type: 'simple', icon: Target },
//   ],
//   Productivity: [
//     { name: 'Deep Work', goal: 2, unit: 'hours', type: 'duration', icon: Target },
//     { name: 'Plan Tomorrow', goal: 1, unit: 'session', type: 'simple', icon: Target },
//     { name: 'No Social Media', goal: 1, unit: 'day', type: 'simple', icon: CheckCircle },
//   ],
// };

// export default function AddHabitModal({ onClose, onAdd }: AddHabitModalProps) {
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [customMode, setCustomMode] = useState(false);
//   const [formData, setformData] = useState({
//     name: '',
//     category: 'Health' as 'Health'|'Fitness'|'Learning'|'Productivity',
//     type: 'simple' as 'simple'|'counter'|'duration',
//     goal: 1,
//     unit: 'time',
//   });

//   const handleSuggestionClick = (suggestion: Suggestion, category: string) => {
//     const habitData = {
//       ...suggestion,
//       category: category as 'Health'|'Fitness'|'Learning'|'Productivity',
//     };
//     onAdd(habitData);
//     onClose();
//   };

//   const handleCustomSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (formData.name.trim()) {
//       onAdd(formData);
//       onClose();
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
//       <div className="glass w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
//         <div className="sticky top-0 glass p-4 flex items-center justify-between border-b border-white/10">
//           <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add New Habit</h2>
//           <button
//             onClick={onClose}
//             className="p-1 rounded-lg hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
//           >
//             <X weight="bold" className="w-5 h-5 text-slate-600 dark:text-slate-400" />
//           </button>
//         </div>

//         <div className="p-4 space-y-4">
//           {!customMode ? (
//             <>
//               <div className="grid grid-cols-2 gap-2">
//                 {Object.keys(HABIT_SUGGESTIONS).map(category => (
//                   <button
//                     key={category}
//                     onClick={() => setSelectedCategory(selectedCategory === category ? '' : category)}
//                     className={`p-3 rounded-lg border transition-all ${
//                       selectedCategory === category
//                         ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
//                         : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
//                     }`}
//                   >
//                     <div className="font-medium text-sm">{category}</div>
//                   </button>
//                 ))}
//               </div>

//               {selectedCategory && (
//                 <div className="space-y-2">
//                   <h3 className="font-medium text-slate-700 dark:text-slate-300">{selectedCategory} Habits</h3>
//                   {HABIT_SUGGESTIONS[selectedCategory].map((suggestion, index) => {
//                     const IconComponent = suggestion.icon;
//                     return (
//                       <button
//                         key={index}
//                         onClick={() => handleSuggestionClick(suggestion, selectedCategory)}
//                         className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all text-left group"
//                       >
//                         <div className="flex items-center gap-3">
//                           <IconComponent weight="duotone" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                           <div className="flex-1">
//                             <div className="font-medium text-slate-800 dark:text-white">{suggestion.name}</div>
//                             <div className="text-sm text-slate-500 dark:text-slate-400">
//                               Goal: {suggestion.goal} {suggestion.unit}
//                             </div>
//                           </div>
//                           <div className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 capitalize">
//                             {suggestion.type}
//                           </div>
//                         </div>
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}

//               <button
//                 onClick={() => setCustomMode(true)}
//                 className="w-full p-3 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 transition-colors text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
//               >
//                 + Create Custom Habit
//               </button>
//             </>
//           ) : (
//             <form onSubmit={handleCustomSubmit} className="space-y-4">
//               {/* name input, category selector, type selector, goal/unit fields, buttons */}
//               {/* (same as before) */}
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


'use client';

import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { X, Target, CheckCircle, Heart } from '@phosphor-icons/react';
import type { Habit } from '../../types/habit';

interface AddHabitModalProps {
  onClose: () => void;
  onAdd: (habit: Omit<Habit, 'id' | 'createdAt' | 'progress' | 'completed' | 'streak'>) => void;
}

type Suggestion = {
  name: string;
  goal: number;
  unit: string;
  type: 'simple' | 'counter' | 'duration';
  icon: React.ElementType;
};

const HABIT_SUGGESTIONS: Record<string, Suggestion[]> = {
  Health: [
    { name: 'Drink Water', goal: 8, unit: 'glasses', type: 'counter', icon: Target },
    { name: 'Take Vitamins', goal: 1, unit: 'dose', type: 'simple', icon: Heart },
    { name: 'Meditate', goal: 10, unit: 'minutes', type: 'duration', icon: Target },
  ],
  Fitness: [
    { name: 'Exercise', goal: 30, unit: 'minutes', type: 'duration', icon: Target },
    { name: 'Walk', goal: 10000, unit: 'steps', type: 'counter', icon: Target },
    { name: 'Stretching', goal: 15, unit: 'minutes', type: 'duration', icon: Heart },
  ],
  Learning: [
    { name: 'Read', goal: 30, unit: 'minutes', type: 'duration', icon: Target },
    { name: 'Practice Language', goal: 20, unit: 'minutes', type: 'duration', icon: Target },
    { name: 'Online Course', goal: 1, unit: 'lesson', type: 'simple', icon: Target },
  ],
  Productivity: [
    { name: 'Deep Work', goal: 2, unit: 'hours', type: 'duration', icon: Target },
    { name: 'Plan Tomorrow', goal: 1, unit: 'session', type: 'simple', icon: Target },
    { name: 'No Social Media', goal: 1, unit: 'day', type: 'simple', icon: CheckCircle },
  ],
};

export default function AddHabitModal({ onClose, onAdd }: AddHabitModalProps) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [customMode, setCustomMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Health' as 'Health' | 'Fitness' | 'Learning' | 'Productivity',
    type: 'simple' as 'simple' | 'counter' | 'duration',
    goal: 1,
    unit: 'time',
  });

  const handleSuggestionClick = (suggestion: Suggestion, category: string) => {
    const habitData = {
      ...suggestion,
      category: category as 'Health' | 'Fitness' | 'Learning' | 'Productivity',
    };
    onAdd(habitData);
    onClose();
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onAdd(formData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl">
        <div className="sticky top-0 glass p-4 flex items-center justify-between border-b border-white/10">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Add New Habit</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
          >
            <X weight="bold" className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {!customMode ? (
            <>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(HABIT_SUGGESTIONS).map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(selectedCategory === category ? '' : category)}
                    className={`p-3 rounded-lg border transition-all ${
                      selectedCategory === category
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="font-medium text-sm">{category}</div>
                  </button>
                ))}
              </div>

              {selectedCategory && (
                <div className="space-y-2">
                  <h3 className="font-medium text-slate-700 dark:text-slate-300">{selectedCategory} Habits</h3>
                  {HABIT_SUGGESTIONS[selectedCategory].map((suggestion, index) => {
                    const IconComponent = suggestion.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion, selectedCategory)}
                        className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <IconComponent weight="duotone" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          <div className="flex-1">
                            <div className="font-medium text-slate-800 dark:text-white">{suggestion.name}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">
                              Goal: {suggestion.goal} {suggestion.unit}
                            </div>
                          </div>
                          <div className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 capitalize">
                            {suggestion.type}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                onClick={() => setCustomMode(true)}
                className="w-full p-3 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 transition-colors text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                + Create Custom Habit
              </button>
            </>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              {/* Name input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Habit Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                  required
                />
              </div>

              {/* Category selector */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value as 'Health' | 'Fitness' | 'Learning' | 'Productivity',
                    }))
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                >
                  <option value="Health">Health</option>
                  <option value="Fitness">Fitness</option>
                  <option value="Learning">Learning</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>

              {/* Type selector */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Habit Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      type: e.target.value as 'simple' | 'counter' | 'duration',
                    }))
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                >
                  <option value="simple">Simple</option>
                  <option value="counter">Counter</option>
                  <option value="duration">Duration</option>
                </select>
              </div>

              {/* Goal */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Goal
                </label>
                <input
                  type="number"
                  min={1}
                  value={formData.goal}
                  onChange={(e) => setFormData((prev) => ({ ...prev, goal: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                />
              </div>

              {/* Unit */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Unit (e.g., reps, minutes, etc.)
                </label>
                <input
                  type="text"
                  value={formData.unit}
                  onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setCustomMode(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:underline"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Habit
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
