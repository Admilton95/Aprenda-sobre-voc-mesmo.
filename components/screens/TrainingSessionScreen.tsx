

import React from 'react';
import { IntelligenceType, GameResult, GameHistoryRecord, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';
import { INTELLIGENCE_DATA } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';
import LogicalGame from '../games/LogicalGame';
import LinguisticGame from '../games/LinguisticGame';
import SpatialGame from '../games/SpatialGame';
import KinestheticGame from '../games/KinestheticGame';
import MusicalGame from '../games/MusicalGame';
import InterpersonalGame from '../games/InterpersonalGame';
import IntrapersonalGame from '../games/IntrapersonalGame';
import NaturalistGame from '../games/NaturalistGame';
import { ArrowLeft } from 'lucide-react';

interface TrainingSessionScreenProps {
  intelligence: IntelligenceType;
  age: number;
  ageGroup: AgeGroup;
  onComplete: (record: GameHistoryRecord) => void;
  onBack: () => void;
  addGameRecord: (intelligence: IntelligenceType, score: number, durationSeconds: number) => void;
  difficulty: Difficulty;
}

const TrainingSessionScreen: React.FC<TrainingSessionScreenProps> = ({ intelligence, age, ageGroup, onComplete, onBack, addGameRecord, difficulty }) => {
  const [completionData, setCompletionData] = React.useState<{ score: number, isSuccess: boolean } | null>(null);
  const [lastGameRecord, setLastGameRecord] = React.useState<GameHistoryRecord | null>(null);

  const handleGameEnd = (result: GameResult) => {
    const isSuccess = result.score >= 50;
    addGameRecord(intelligence, result.score, result.durationSeconds);
    const record: GameHistoryRecord = {
        date: new Date().toISOString(),
        intelligence,
        score: result.score,
        durationSeconds: result.durationSeconds,
    };
    setLastGameRecord(record);
    setCompletionData({ score: result.score, isSuccess });
  };
  
  const handleContinue = () => {
    if (lastGameRecord) {
        onComplete(lastGameRecord);
    }
  };

  const renderGame = () => {
    const gameProps = { onGameEnd: handleGameEnd, age, ageGroup, difficulty };
    switch (intelligence) {
      case IntelligenceType.Logical: return <LogicalGame {...gameProps} />;
      case IntelligenceType.Linguistic: return <LinguisticGame {...gameProps} />;
      case IntelligenceType.Spatial: return <SpatialGame {...gameProps} />;
      case IntelligenceType.Kinesthetic: return <KinestheticGame {...gameProps} />;
      case IntelligenceType.Musical: return <MusicalGame {...gameProps} />;
      case IntelligenceType.Interpersonal: return <InterpersonalGame {...gameProps} />;
      case IntelligenceType.Intrapersonal: return <IntrapersonalGame {...gameProps} />;
      case IntelligenceType.Naturalist: return <NaturalistGame {...gameProps} />;
      default: return <p>Jogo para {intelligence} não encontrado.</p>;
    }
  };
  
  const { icon: Icon, color } = INTELLIGENCE_DATA[intelligence];

  return (
    <div className="relative">
      <Card>
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <Icon className={`w-10 h-10 ${color}`} />
            <h2 className={`text-2xl font-bold ${color}`}>Treino: {intelligence}</h2>
          </div>
          <Button onClick={onBack} variant="ghost" size="sm">
            <ArrowLeft className="w-5 h-5 mr-1" /> Voltar
          </Button>
        </div>
        <div className="flex justify-center items-center p-4 bg-slate-100 rounded-lg min-h-[300px]">
          {renderGame()}
        </div>
      </Card>
      {completionData && (
        <GameCompletionOverlay 
          score={completionData.score}
          isSuccess={completionData.isSuccess}
          onContinue={handleContinue}
          buttonText="Ver Relatório"
        />
      )}
    </div>
  );
};

export default TrainingSessionScreen;