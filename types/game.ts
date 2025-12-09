export interface Location {
  id: string;
  name: string;
  coordinates: [number, number]; // [latitude, longitude]
  country: string;
  description: string;
  questions: Question[];
  imageUrl?: string;
  category: 'landmark' | 'city' | 'natural' | 'cultural' | 'historical';
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | number;
  points: number;
  hint?: string;
}

export interface GameProgress {
  userId: string;
  visitedLocations: string[];
  completedQuestions: string[];
  totalPoints: number;
  level: number;
  achievements: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserScore {
  userId: string;
  username: string;
  totalPoints: number;
  level: number;
  locationsExplored: number;
  lastPlayed: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
}

