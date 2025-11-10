
export enum IntelligenceType {
  Logical = 'Lógico-Matemática',
  Linguistic = 'Linguística-Verbal',
  Spatial = 'Espacial-Visual',
  Kinesthetic = 'Corporal-Cinestésica',
  Musical = 'Musical',
  Interpersonal = 'Interpessoal',
  Intrapersonal = 'Intrapessoal',
  Naturalist = 'Naturalista',
}

export interface UserProfile {
  name: string;
  age: string;
  hobbies: string;
  activities: string;
}

export type Scores = Record<IntelligenceType, number>;

export interface TestResult {
  intelligence: IntelligenceType;
  score: number;
}
