import React from 'react';
import Button from './Button';
import Card from './Card';
import { Award } from 'lucide-react';
import Confetti from './Confetti';

interface GameCompletionOverlayProps {
  score: number;
  onContinue: () => void;
  isSuccess: boolean;
  buttonText?: string;
}

const GameCompletionOverlay: React.FC<GameCompletionOverlayProps> = ({ score, onContinue, isSuccess, buttonText }) => {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
        {isSuccess && <Confetti />}
        <Card className="text-center max-w-sm w-full relative z-10 animate-fade-in-up">
          <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Teste Concluído!</h2>
          <p className="text-slate-600 mb-6">Sua pontuação nesta etapa foi:</p>
          <p className="text-5xl font-extrabold text-blue-600 mb-8">{score}%</p>
          <Button onClick={onContinue} className="w-full text-lg">
            {buttonText || 'Próxima Etapa'}
          </Button>
        </Card>
      </div>
    </>
  );
};

export default GameCompletionOverlay;
