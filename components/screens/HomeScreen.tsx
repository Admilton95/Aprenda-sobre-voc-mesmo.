import React from 'react';
import { UserData } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import TrainingStatsHeader from '../ui/TrainingStatsHeader';
import { DAILY_GOAL } from '../../hooks/useTrainingStats';
import CyborgBrainLogo from '../ui/CyborgBrainLogo';
import { BrainCircuit } from 'lucide-react';

interface HomeScreenProps {
  userData: UserData | null;
  onStartTest: () => void;
  isGuest: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ userData, onStartTest, isGuest }) => {

  const hasTakenTest = userData && userData.testHistory.length > 0;
  
  return (
    <div>
      {userData && !isGuest && <TrainingStatsHeader stats={userData.stats} dailyGoal={DAILY_GOAL} />}
      <Card className="text-center">
          <CyborgBrainLogo className="animate-float" />
          <h1 className="text-4xl font-bold text-slate-800 mb-2 animate-reveal" style={{ animationDelay: '100ms' }}>
            Bem-vindo{userData ? `, ${userData.profile.name}` : ''}!
          </h1>
          <p className="text-slate-600 mb-10 animate-reveal" style={{ animationDelay: '200ms' }}>
            {hasTakenTest ? "Continue seu desenvolvimento ou refaça o teste." : "Pronto para descobrir seu potencial?"}
          </p>
          <div className="flex flex-col items-center gap-6 animate-reveal" style={{ animationDelay: '300ms' }}>
              <Button onClick={onStartTest} size="lg" className="w-full max-w-sm flex items-center justify-center gap-2 animate-pulse-slow">
                  <BrainCircuit className="w-5 h-5"/>
                  {hasTakenTest ? "Refazer Teste Completo" : "Iniciar Teste Completo"}
              </Button>
          </div>
          {isGuest && (
              <p className="text-sm text-slate-500 mt-8">
                  Você está no modo convidado. Para salvar seu progresso e acessar o modo treino e perfil, por favor, crie uma conta.
              </p>
          )}
      </Card>
    </div>
  );
};

export default HomeScreen;