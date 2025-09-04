// import React from 'react';
// import { TrendingUp, Target, Calendar, Award } from '@phosphor-icons/react';
// import { Habit } from '../../types/habit';


// interface StatsProps {
//   completedHabits: number;
//   totalHabits: number;
//   completionRate: number;
//   habits: Habit[];
// }

// export default function Stats({ completedHabits, totalHabits, completionRate, habits }: StatsProps) {
//   const longestStreak = habits.reduce((max, habit) => Math.max(max, habit.streak), 0);
  
//   return (
//     <div className="glass rounded-2xl p-4">
//       <div className="flex items-center gap-2 mb-4">
//         <TrendingUp weight="duotone" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//         <h2 className="font-semibold text-slate-800 dark:text-white">Today's Progress</h2>
//       </div>
      
//       <div className="grid grid-cols-2 gap-4">
//         <div className="text-center">
//           <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
//             {completedHabits}
//           </div>
//           <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
//             <Target className="w-3 h-3" />
//             Completed
//           </div>
//         </div>
        
//         <div className="text-center">
//           <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
//             {totalHabits}
//           </div>
//           <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
//             <Calendar className="w-3 h-3" />
//             Total
//           </div>
//         </div>
//       </div>
      
//       <div className="mt-4">
//         <div className="flex items-center justify-between text-sm mb-2">
//           <span className="text-slate-600 dark:text-slate-300">Progress</span>
//           <span className="font-semibold text-slate-800 dark:text-white">{completionRate}%</span>
//         </div>
//         <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
//           <div 
//             className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
//             style={{ width: `${completionRate}%` }}
//           />
//         </div>
//       </div>
      
//       {longestStreak > 0 && (
//         <div className="mt-4 flex items-center justify-center gap-2 px-3 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
//           <Award weight="duotone" className="w-4 h-4 text-orange-600 dark:text-orange-400" />
//           <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
//             Best Streak: {longestStreak} days
//           </span>
//         </div>
//       )}
//     </div>
//   );
// }

import { TrendUp, Target, Calendar, Medal } from '@phosphor-icons/react';
import type { Habit } from '../../types/habit';

interface StatsProps {
  completedHabits: number;
  totalHabits: number;
  completionRate: number;
  habits: Habit[];
}

export default function Stats({ completedHabits, totalHabits, completionRate, habits }: StatsProps) {
  const longestStreak = habits.reduce((max, habit) => Math.max(max, habit.streak), 0);
  
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendUp weight="duotone" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h2 className="font-semibold text-slate-800 dark:text-white">Today's Progress</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {completedHabits}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <Target className="w-3 h-3" />
            Completed
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {totalHabits}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <Calendar className="w-3 h-3" />
            Total
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-slate-600 dark:text-slate-300">Progress</span>
          <span className="font-semibold text-slate-800 dark:text-white">{completionRate}%</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
      
      {longestStreak > 0 && (
        <div className="mt-4 flex items-center justify-center gap-2 px-3 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
          <Medal weight="duotone" className="w-4 h-4 text-orange-600 dark:text-orange-400" />
          <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
            Best Streak: {longestStreak} days
          </span>
        </div>
      )}
    </div>
  );
}
