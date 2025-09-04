// import React from 'react';
// import { TrendUp } from '@phosphor-icons/react';
// import type { Habit } from '../../types/habit';
// import HabitCard from './HabitCard';

// interface HabitListProps {
//   habits: Habit[];
//   onUpdate: (id: string, updates: Partial<Habit>) => void;
//   onDelete: (id: string) => void;
//   onIncrement: (id: string, amount: number) => void;
//   onHabitClick: (habit: Habit) => void;
//   onAddHabit: () => void;
// }

// export default function HabitList({ 
//   habits, 
//   onUpdate, 
//   onDelete, 
//   onIncrement, 
//   onHabitClick, 
//   onAddHabit 
// }: HabitListProps) {
//   if (habits.length === 0) {
//     return (
//       <div className="text-center py-12">
//         <TrendingUp weight="light" className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
//         <p className="text-slate-500 dark:text-slate-400 mb-4">No habits yet</p>
//         <button
//           onClick={onAddHabit}
//           className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//         >
//           Create Your First Habit
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       {habits.map(habit => (
//         <HabitCard
//           key={habit.id}
//           habit={habit}
//           onUpdate={onUpdate}
//           onDelete={onDelete}
//           onIncrement={onIncrement}
//           onClick={() => onHabitClick(habit)}
//         />
//       ))}
//     </div>
//   );
// }

// client/src/components/habits/HabitList.tsx

import { TrendUp } from '@phosphor-icons/react';
import type { Habit } from '../../types/habit';
import HabitCard from './HabitCard';

interface HabitListProps {
  habits: Habit[];
  onUpdate: (id: string, updates: Partial<Habit>) => void;
  onDelete: (id: string) => void;
  onIncrement: (id: string, amount: number) => void;
  onHabitClick: (habit: Habit) => void;
  onAddHabit: () => void;
}

export default function HabitList({
  habits,
  onUpdate,
  onDelete,
  onIncrement,
  onHabitClick,
  onAddHabit,
}: HabitListProps) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-12">
        <TrendUp weight="light" className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
        <p className="text-slate-500 dark:text-slate-400 mb-4">No habits yet</p>
        <button
          onClick={onAddHabit}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Create Your First Habit
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {habits.map(habit => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onIncrement={onIncrement}
          onClick={() => onHabitClick(habit)}
        />
      ))}
    </div>
  );
}
