import React, { useState } from 'react';
import { TestResult, IntelligenceType } from '../../types';
import { INTELLIGENCE_DATA } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';
import TTSButton from '../ui/TTSButton';

interface ReportScreenProps {
  results: TestResult[];
  iqSummary: string;
  onSelectToDevelop: (intelligences: IntelligenceType[]) => void;
}

const ReportScreen: React.FC<ReportScreenProps> = ({ results, iqSummary, onSelectToDevelop }) => {
  const [selected, setSelected] = useState<IntelligenceType[]>([]);

  const toggleSelection = (intelligence: IntelligenceType) => {
    setSelected(prev =>
      prev.includes(intelligence)
        ? prev.filter(i => i !== intelligence)
        : [...prev, intelligence].slice(-2)
    );
  };

  const highestIntelligence = results[0]?.intelligence;
  
  return (
    <Card>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2 flex items-center justify-center gap-2">
            Seu Relatório de Inteligências
            <TTSButton text="Seu Relatório de Inteligências"/>
        </h2>
        <p className="text-slate-600 flex items-center justify-center gap-2">
            Seu perfil de inteligência é: <span className="font-semibold text-blue-600">{iqSummary}</span>
            <TTSButton text={`Seu perfil de inteligência é ${iqSummary}`} />
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {results.map(({ intelligence, score }) => {
          const { icon: Icon, color } = INTELLIGENCE_DATA[intelligence];
          const isSelected = selected.includes(intelligence);
          const isHighest = intelligence === highestIntelligence;
          
          return (
            <div
              key={intelligence}
              onClick={() => toggleSelection(intelligence)}
              aria-pressed={isSelected}
              role="button"
              tabIndex={0}
              className={`p-4 rounded-lg flex items-center gap-4 border transition-all duration-200 cursor-pointer transform hover:scale-105 hover:shadow-lg ${
                isSelected ? 'bg-blue-100 border-blue-400 ring-2 ring-blue-300' : isHighest ? 'bg-yellow-50 border-yellow-300' : 'bg-white/70 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-8 h-8 ${color}`} />
              <div className="flex-grow">
                <p className="font-bold text-slate-800 flex items-center gap-2">
                  {intelligence}
                  <TTSButton text={`${intelligence}, pontuação ${score} por cento.`}/>
                </p>
                <div className="w-full bg-slate-200 rounded-full h-2.5 mt-1">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${score}%` }}></div>
                </div>
              </div>
              <span className="font-bold text-xl text-slate-700 w-16 text-right">{score}%</span>
            </div>
          );
        })}
      </div>

      <div className="text-center bg-slate-100/70 p-6 rounded-lg border border-slate-200">
        <h3 className="font-semibold text-xl text-slate-800 mb-2 flex items-center justify-center gap-2">
            Próximo Passo
            <TTSButton text="Próximo Passo" />
        </h3>
        <p className="text-slate-600 mb-4 flex items-center justify-center gap-2">
          Selecione duas inteligências que você gostaria de desenvolver. Vamos criar um plano personalizado para você.
           <TTSButton text="Selecione duas inteligências que você gostaria de desenvolver. Vamos criar um plano personalizado para você."/>
        </p>
        <Button onClick={() => onSelectToDevelop(selected)} disabled={selected.length !== 2}>
          Gerar Recomendações
        </Button>
        {selected.length !== 2 && <p className="text-xs text-red-500 mt-2">Por favor, selecione exatamente 2 inteligências.</p>}
      </div>
    </Card>
  );
};

export default ReportScreen;