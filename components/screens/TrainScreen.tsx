import React from 'react';
import { IntelligenceType } from '../../types';
import { INTELLIGENCE_DATA } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface TrainScreenProps {
  onSelect: (intelligence: IntelligenceType) => void;
  onBack: () => void;
}

const TrainScreen: React.FC<TrainScreenProps> = ({ onSelect, onBack }) => {
  return (
    <Card className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-4 text-slate-100">Modo Treino</h2>
      <p className="text-center text-slate-300 mb-8">
        Escolha uma inteligência para praticar com jogos focados.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(INTELLIGENCE_DATA).map(([key, data]) => {
          const intelligence = key as IntelligenceType;
          const { icon: Icon, color } = data;
          return (
            <button
              key={intelligence}
              onClick={() => onSelect(intelligence)}
              className={`flex flex-col items-center justify-center p-4 rounded-lg text-center transition-all duration-200 bg-slate-700/50 hover:bg-slate-700 hover:scale-105 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 ${color.replace('text-', 'focus:ring-')}`}
            >
              <Icon className={`w-12 h-12 mb-2 ${color}`} />
              <span className="font-semibold text-sm">{intelligence.split('-')[0]}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-12 text-center">
        <Button onClick={onBack} variant="ghost">
          Voltar à Tela Inicial
        </Button>
      </div>
    </Card>
  );
};

export default TrainScreen;