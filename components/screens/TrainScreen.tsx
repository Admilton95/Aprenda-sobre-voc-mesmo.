import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { IntelligenceType, Difficulty } from '../../types';
import { INTELLIGENCE_DATA } from '../../constants';

interface TrainScreenProps {
  onSelectIntelligence: (intelligence: IntelligenceType) => void;
  onStartRandomTraining: () => void;
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

const TrainScreen: React.FC<TrainScreenProps> = ({ onSelectIntelligence, onStartRandomTraining, difficulty, onDifficultyChange }) => {
  const [view, setView] = useState<'options' | 'select'>('options');

  return (
    <div>
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-800">Modo Treino</h2>
      </div>
      
      {view === 'options' ? (
        <div className="text-center animate-fade-in">
          <p className="text-slate-600 mb-8">
            Como você gostaria de treinar hoje?
          </p>
          <div className="flex flex-col items-center gap-6">
            <Button onClick={() => setView('select')} variant="primary" className="w-full max-w-sm text-lg">
              Escolher Treino Específico
            </Button>
            <Button onClick={onStartRandomTraining} variant="secondary" className="w-full max-w-sm text-lg">
              Treino Aleatório
            </Button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <p className="text-center text-slate-600 mb-4">
            Escolha uma inteligência para praticar e o nível de dificuldade.
          </p>
          <div className="flex justify-center gap-4 mb-6">
            <Button 
                variant={difficulty === 'normal' ? 'primary' : 'ghost'} 
                onClick={() => onDifficultyChange('normal')} 
                size="sm"
            >
                Normal
            </Button>
            <Button 
                variant={difficulty === 'expert' ? 'primary' : 'ghost'} 
                onClick={() => onDifficultyChange('expert')} 
                size="sm"
            >
                Expert
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(INTELLIGENCE_DATA).map(([key, { icon: Icon, color }]) => {
                const intelligence = key as IntelligenceType;
                return (
                    <button
                        key={intelligence}
                        onClick={() => onSelectIntelligence(intelligence)}
                        className="flex flex-col items-center justify-center gap-3 p-4 bg-white/60 hover:bg-white/90 rounded-xl transition-all duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl border border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                        <Icon className={`w-12 h-12 ${color}`} />
                        <span className="font-semibold text-center text-sm text-slate-700">{intelligence.split('-')[0]}</span>
                    </button>
                )
            })}
          </div>
           <div className="text-center mt-8">
              <Button onClick={() => setView('options')} variant="ghost">Voltar</Button>
            </div>
        </div>
      )}
    </Card>
    </div>
  );
};

export default TrainScreen;