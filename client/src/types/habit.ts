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

import type { TimeOfDay, MoodType, HabitPhase, HabitScience } from './models';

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
  
  // Time-based tracking
  timeOfDay?: TimeOfDay;  // Made optional
  scheduledTime?: string;
  duration?: number;
  
  // Habit stacking
  partOfStack?: string; // Stack ID
  stackPosition?: number;
  
  // Progress tracking
  history?: {  // Made optional
    date: string;
    completed: boolean;
    progress: number;
    mood?: MoodType;
  }[];
  
  // Gamification
  points?: number;  // Made optional
  level?: number;  // Made optional
  phase?: HabitPhase;  // Made optional
  
  // Social features
  isPublic?: boolean;  // Made optional
  groupId?: string;
  buddies?: string[];  // Made optional
  
  // Science and insights
  science?: HabitScience;
  difficulty?: number;  // Made optional
  
  // Notifications
  reminders?: {  // Made optional
    time: string;
    days: number[];
    enabled: boolean;
    contextBased: boolean;
    progressiveIntensity: boolean;
  }[];
  
  // Analytics
  analytics?: {  // Made optional
    successRate: number;
    bestStreak: number;
    totalCompletions: number;
    averageProgress: number;
    correlatedHabits: string[]; // Habit IDs
    mostProductiveTime?: string;
  };
}
