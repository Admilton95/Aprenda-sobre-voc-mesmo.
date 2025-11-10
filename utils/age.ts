
export type AgeGroup = 'child' | 'pre-teen' | 'teen' | 'young-adult' | 'adult';

export const getAgeGroup = (age: number): AgeGroup => {
    if (age <= 6) return 'child';
    if (age <= 10) return 'pre-teen';
    if (age <= 15) return 'teen';
    if (age <= 20) return 'young-adult';
    return 'adult';
};
      