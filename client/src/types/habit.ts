// export interface Habit {
//   id: string;
//   name: string;
//   category: 'Health' | 'Fitness' | 'Learning' | 'Productivity';
//   type: 'simple' | 'counter' | 'duration';
//   goal: number;
//   progress: number;
//   unit: string;
//   streak: number;
//   completed: boolean;
//   createdAt: string;
// }

// client/src/types/habit.ts

export interface Habit {
  id: string;
  name: string;
  category: 'Health' | 'Fitness' | 'Learning' | 'Productivity';
  type: 'simple' | 'counter' | 'duration';
  goal: number;
  progress: number;
  unit: string;
  streak: number;
  completed: boolean;
  createdAt: string;
}
