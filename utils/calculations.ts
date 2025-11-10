import { TestResult, IntelligenceType } from '../types';

/**
 * Calcula o QI com base nos resultados do teste.
 * Dá um peso maior às pontuações mais baixas para refletir as áreas de dificuldade.
 * @param results - Um array de objetos TestResult.
 * @returns A pontuação de QI calculada.
 */
export const calculateQI = (results: TestResult[]): number => {
    if (results.length === 0) return 100;

    let weightedSum = 0;
    let totalWeight = 0;

    results.forEach(result => {
        // A pontuação mais baixa recebe um peso maior
        const weight = 101 - result.score; 
        weightedSum += result.score * weight;
        totalWeight += weight;
    });

    if (totalWeight === 0) return 100;

    const weightedAverage = weightedSum / totalWeight;

    // Mapeia a média ponderada (0-100) para uma faixa de QI mais familiar (por exemplo, 50-150)
    const iq = 50 + weightedAverage;

    return Math.round(iq);
};

/**
 * Calcula a saúde da memória com base no desempenho em jogos de memória.
 * @param results - Um array de objetos TestResult.
 * @returns A porcentagem de saúde da memória.
 */
export const calculateMemoryHealth = (results: TestResult[]): number => {
    // Inteligências que dependem mais fortemente da memória de curto prazo nos nossos jogos
    const memoryIntelligences = [
        IntelligenceType.Spatial,
        IntelligenceType.Musical,
        IntelligenceType.Kinesthetic,
    ];

    const memoryResults = results.filter(r => memoryIntelligences.includes(r.intelligence));

    if (memoryResults.length === 0) return 75; // Valor padrão

    const totalScore = memoryResults.reduce((sum, result) => sum + result.score, 0);
    const average = totalScore / memoryResults.length;

    return Math.round(average);
};