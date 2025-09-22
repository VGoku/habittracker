export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type HabitPhase = 'forming' | 'maintaining' | 'mastering';
export type MoodType = 'great' | 'good' | 'neutral' | 'bad' | 'terrible';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
  subscriptionStatus: 'free' | 'premium' | 'pro';
  subscriptionValidUntil?: string;
  points: number;
  level: number;
  achievements: Achievement[];
  buddies: string[]; // User IDs
  groups: string[]; // Group IDs
}

export interface HabitStack {
  id: string;
  name: string;
  timeOfDay: TimeOfDay;
  habits: string[]; // Habit IDs in sequence
  userId: string;
  isActive: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  points: number;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  rewards: {
    points: number;
    achievement?: Achievement;
  };
  participants: string[]; // User IDs
  progress: Record<string, number>; // User ID -> progress
  startDate: string;
  endDate: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  members: string[]; // User IDs
  habits: string[]; // Shared Habit IDs
  challenges: string[]; // Challenge IDs
  createdBy: string; // User ID
  createdAt: string;
}

export interface MoodLog {
  id: string;
  userId: string;
  mood: MoodType;
  note?: string;
  date: string;
  relatedHabits: string[]; // Habit IDs
}

export interface HabitScience {
  habitId: string;
  phase: HabitPhase;
  difficulty: number; // 1-10
  scienceBackup: {
    summary: string;
    benefits: string[];
    research: string[];
  };
  suggestedDuration: number; // in days
  adaptiveDifficulty: {
    currentLevel: number;
    successRate: number;
    nextMilestone: number;
  };
}

export interface Notification {
  id: string;
  userId: string;
  habitId: string;
  type: 'reminder' | 'streak' | 'achievement' | 'challenge';
  title: string;
  message: string;
  scheduledFor: string;
  context?: {
    location?: string;
    timeOfDay?: TimeOfDay;
    intensity?: 'gentle' | 'moderate' | 'urgent';
  };
  delivered: boolean;
  interactedWith: boolean;
}
