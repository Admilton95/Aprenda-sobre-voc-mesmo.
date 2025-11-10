
import { IntelligenceType } from '../types';

const ALL_INTELLIGENCES = Object.values(IntelligenceType);

export const getRandomIntelligence = (): IntelligenceType => {
    const randomIndex = Math.floor(Math.random() * ALL_INTELLIGENCES.length);
    return ALL_INTELLIGENCES[randomIndex];
};
