
import React from 'react';
import { GameHistoryRecord } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Award, TrendingUp, Clock } from 'lucide-react';
import { INTELLIGENCE_DATA } from '../../constants';

interface TrainingReportScreenProps {
  gameRecord: GameHistoryRecord | null;
  onContinue: () => void;
}

const TrainingReportScreen: React.FC<TrainingReportScreenProps> = ({ gameRecord, onContinue }) => {
  if (!gameRecord) {
    return (
      <Card className="text-center animate-fade-in-up">
        <h2 className="text-2xl font-bold text-slate-800">Nenhum dado de treino encontrado.</h2>
        <Button onClick={onContinue} size="lg" className="mt-4">
          Voltar ao Treino
        </Button>
      </Card>
    );
  }

  const { intelligence, score, durationSeconds } = gameRecord;
  const { icon: Icon, color } = INTELLIGENCE_DATA[intelligence];

  return (
    <Card className="text-center animate-fade-in-up">
      <Award className="w-20 h-20 text-amber-500 mx-auto mb-4" />
      
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Sessão de Treino Concluída!</h2>
      <p className="text-slate-600 mb-8">
        Excelente trabalho! Você praticou sua inteligência <span className={`font-bold ${color}`}>{intelligence}</span>.
      </p>

      <div className="bg-slate-100 p-6 rounded-lg mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1"><Icon className={`w-4 h-4 ${color}`}/> Pontuação</p>
          <p className={`text-5xl font-extrabold ${score > 70 ? 'text-green-600' : 'text-indigo-600'}`}>{score}%</p>
        </div>
        <div>
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1"><Clock className="w-4 h-4" /> Tempo</p>
          <p className="text-5xl font-extrabold text-slate-700">{durationSeconds}<span className="text-2xl">s</span></p>
        </div>
      </div>
      
      <p className="text-slate-600 mb-8 flex items-center justify-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-500" />
        Você aumentou seu XP e manteve sua ofensiva diária!
      </p>

      <Button onClick={onContinue} size="lg">
        Continuar Treinando
      </Button>
    </Card>
  );
};

export default TrainingReportScreen;
