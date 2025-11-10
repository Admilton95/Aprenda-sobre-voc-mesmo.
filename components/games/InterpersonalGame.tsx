import React, { useState, useMemo } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const questions = [
  { scenario: 'Seu amigo parece triste. O que você faz?', best: 'Pergunta se ele quer conversar sobre o que aconteceu.', options: ['Ignora, para não incomodar.', 'Conta uma piada para animá-lo.'] },
  { scenario: 'Em um trabalho em grupo, um colega não está contribuindo. Como você age?', best: 'Chama-o para conversar em particular e oferece ajuda.', options: ['Reclama dele para o resto do grupo.', 'Faz o trabalho dele sem dizer nada.'] },
  { scenario: 'Você discorda da opinião de alguém em uma discussão. Qual sua atitude?', best: 'Ouve o ponto de vista dele e explica o seu com calma.', options: ['Interrompe e diz que ele está errado.', 'Fica quieto para não gerar conflito.'] },
];

const InterpersonalGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);

  const shuffledQuestions = useMemo(() => [...questions].sort(() => 0.5 - Math.random()), []);

  const finishGame = (finalScore: number) => {
    setScore(finalScore);
    setIsGameFinished(true);
  };

  const handleAnswer = (option: string) => {
    const isCorrect = option === shuffledQuestions[currentQuestionIndex].best;
    playSound(isCorrect);
    
    const updatedScore = score + (isCorrect ? 1 : 0);

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < shuffledQuestions.length) {
      setScore(updatedScore);
      setCurrentQuestionIndex(nextIndex);
    } else {
      finishGame(updatedScore);
    }
  };

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const options = useMemo(() => 
    [...currentQuestion.options, currentQuestion.best].sort(() => Math.random() - 0.5), 
    [currentQuestion]
  );

  return (
    <div className="text-center relative">
       {isGameFinished && <GameCompletionOverlay isSuccess={score > 1} onComplete={() => onComplete(score * 33)} />}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Situações Sociais</h3>
      <p className="text-xl my-6 bg-slate-700/50 p-6 rounded-lg min-h-[8rem] flex items-center justify-center">
        {currentQuestion.scenario}
      </p>
      <div className="flex flex-col gap-4">
        {options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary" className="text-left whitespace-normal h-auto">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default InterpersonalGame;