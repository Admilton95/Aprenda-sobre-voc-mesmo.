import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { BrainCircuit } from 'lucide-react';

interface HomeScreenProps {
  onStart: () => void;
  onStartTrain: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, onStartTrain }) => {
  return (
    <Card className="text-center animate-fade-in-down">
      <div className="flex justify-center mb-6">
        <BrainCircuit className="w-24 h-24 text-blue-400" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4">
        Meu Potencial
      </h1>
      <h2 className="text-2xl text-slate-200 mb-6">Teste das 8 Inteligências</h2>
      <p className="text-slate-300 max-w-2xl mx-auto mb-8">
        Descubra seus talentos e pontos fortes com este teste interativo baseado na teoria das Inteligências Múltiplas de Howard Gardner. Prepare-se para uma jornada de autoconhecimento através de jogos e desafios!
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button onClick={onStart} className="text-xl">
          Começar meu teste
        </Button>
        <Button onClick={onStart} variant="secondary" className="text-lg">
          Repetir Teste
        </Button>
      </div>
       <div className="mt-6">
          <Button onClick={onStartTrain} variant="ghost" className="text-md">
            Modo Treino
          </Button>
        </div>
    </Card>
  );
};

export default HomeScreen;