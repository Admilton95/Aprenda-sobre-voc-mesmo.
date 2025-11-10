

import React, { useState, useMemo } from 'react';
import { IntelligenceType, GameResult, TestResult } from '../../types';
import { getAgeGroup, AgeGroup } from '../../utils/age';
import { INITIAL_SCORES, INTELLIGENCE_DATA } from '../../constants';

import LogicalGame from '../games/LogicalGame';
import LinguisticGame from '../games/LinguisticGame';
import SpatialGame from '../games/SpatialGame';
import KinestheticGame from '../games/KinestheticGame';
import MusicalGame from '../games/MusicalGame';
import InterpersonalGame from '../games/InterpersonalGame';
import IntrapersonalGame from '../games/IntrapersonalGame';
import NaturalistGame from '../games/NaturalistGame';
import ProgressBar from '../ui/ProgressBar';
import Card from '../ui/Card';

interface TestScreenProps {
  age: number;
  ageGroup: AgeGroup;
  onComplete: (results: TestResult[], summary: string) => void;
  addGameRecord: (intelligence: IntelligenceType, score: number, durationSeconds: number) => void;
}

const TEST_SEQUENCE: IntelligenceType[] = Object.values(IntelligenceType);

const TestScreen: React.FC<TestScreenProps> = ({ age, ageGroup, onComplete, addGameRecord }) => {
  const [currentTestIndex, setCurrentTestIndex] = useState(0);
  const [scores, setScores] = useState(INITIAL_SCORES);

  const handleGameEnd = (result: GameResult) => {
    const currentIntelligence = TEST_SEQUENCE[currentTestIndex];
    const validatedScore = Math.max(0, Math.min(100, result.score));
    
    addGameRecord(currentIntelligence, validatedScore, result.durationSeconds);
    
    const newScores = { ...scores, [currentIntelligence]: validatedScore };
    setScores(newScores);

    if (currentTestIndex < TEST_SEQUENCE.length - 1) {
      setCurrentTestIndex(currentTestIndex + 1);
    } else {
      // FIX: Cast the result of Object.entries to the correct tuple type to ensure type safety.
      // The `score` was being inferred as `unknown`, causing type errors in `.map` and `.sort`.
      const finalResults: TestResult[] = (Object.entries(newScores) as [IntelligenceType, number][])
        .map(([intelligence, score]) => ({
          intelligence,
          score,
        }))
        .sort((a, b) => b.score - a.score);

      const summary = finalResults[0].intelligence;
      onComplete(finalResults, summary);
    }
  };

  const renderCurrentGame = () => {
    const intelligence = TEST_SEQUENCE[currentTestIndex];
    const gameProps = {
      onGameEnd: handleGameEnd,
      age,
      ageGroup,
      difficulty: 'normal',
    };

    switch (intelligence) {
      case IntelligenceType.Logical:
        return <LogicalGame {...gameProps} />;
      case IntelligenceType.Linguistic:
        return <LinguisticGame {...gameProps} />;
      case IntelligenceType.Spatial:
        return <SpatialGame {...gameProps} />;
      case IntelligenceType.Kinesthetic:
        return <KinestheticGame {...gameProps} />;
      case IntelligenceType.Musical:
        return <MusicalGame {...gameProps} />;
      case IntelligenceType.Interpersonal:
        return <InterpersonalGame {...gameProps} />;
      case IntelligenceType.Intrapersonal:
        return <IntrapersonalGame {...gameProps} />;
      case IntelligenceType.Naturalist:
        return <NaturalistGame {...gameProps} />;
      default:
        return <div>Jogo não encontrado</div>;
    }
  };
  
  const currentIntelligence = TEST_SEQUENCE[currentTestIndex];
  const { icon: Icon, color, description } = INTELLIGENCE_DATA[currentIntelligence];
  const progress = ((currentTestIndex + 1) / TEST_SEQUENCE.length) * 100;

  return (
    <div>
        <div className="mb-8 text-center">
            <p className="text-slate-600 mb-2">Teste {currentTestIndex + 1} de {TEST_SEQUENCE.length}</p>
            <ProgressBar progress={progress} />
        </div>
        <Card>
            <div className="flex flex-col items-center">
                <div className="text-center mb-6">
                    <Icon className={`w-16 h-16 ${color} mx-auto mb-3`} />
                    <h2 className={`text-3xl font-bold ${color}`}>{currentIntelligence}</h2>
                    <p className="text-slate-600 mt-2 max-w-md mx-auto">{description}</p>
                </div>
                {renderCurrentGame()}
            </div>
        </Card>
    </div>
  );
};

export default TestScreen;