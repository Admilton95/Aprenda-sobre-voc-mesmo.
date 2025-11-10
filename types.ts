export type Difficulty = 'normal' | 'expert';

export enum IntelligenceType {
  Logical = 'Lógico-Matemática',
  Linguistic = 'Linguística',
  Spatial = 'Espacial',
  Kinesthetic = 'Cinestésico-Corporal',
  Musical = 'Musical',
  Interpersonal = 'Interpessoal',
  Intrapersonal = 'Intrapessoal',
  Naturalist = 'Naturalista',
}

export interface UserProfile {
  name: string;
  age: number;
  email: string;
}

export type Scores = Record<IntelligenceType, number>;

export interface GameResult {
  score: number;
  durationSeconds: number;
}

export interface TestResult {
  intelligence: IntelligenceType;
  score: number;
}

export interface GameHistoryRecord {
  date: string; // ISO string
  intelligence: IntelligenceType;
  score: number;
  durationSeconds: number;
}

export interface ComprehensiveTestResult {
    date: string; // ISO string
    results: TestResult[];
    iq: number;
    memoryHealth: number; // Percentage
}

export interface TrainingStats {
  xp: number;
  streak: number;
  gamesToday: number;
  lastPlayed: string | null; // ISO string
}

export interface UserData {
    profile: UserProfile;
    stats: TrainingStats;
    gameHistory: GameHistoryRecord[];
    testHistory: ComprehensiveTestResult[];
}