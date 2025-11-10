import React, { useState, useMemo } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const questions = [
  { sentence: 'O oposto de "rápido" é ___.', answer: 'lento', options: ['devagar', 'longo', 'curto'] },
  { sentence: 'Um sinônimo de "feliz" é ___.', answer: 'contente', options: ['triste', 'zangado', 'cansado'] },
  { sentence: 'A casa era muito ___, com vários quartos.', answer: 'espaçosa', options: ['pequena', 'apertada', 'escura'] },
  { sentence: 'Ele é um aluno ___, sempre tira boas notas.', answer: 'dedicado', options: ['preguiçoso', 'distraído', 'barulhento'] },
  { sentence: 'Para abrir a porta, você precisa da ___.', answer: 'chave', options: ['janela', 'parede', 'mesa'] },
];

const LinguisticGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  
  const shuffledQuestions = useMemo(() => [...questions].sort(() => 0.5 - Math.random()), []);

  const finishGame = (finalScore: number) => {
    setScore(finalScore);
    setIsGameFinished(true);
  }

  const handleAnswer = (option: string) => {
    const isCorrect = option === shuffledQuestions[currentQuestionIndex].answer;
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
    [...currentQuestion.options, currentQuestion.answer].sort(() => Math.random() - 0.5), 
    [currentQuestion]
  );

  return (
    <div className="text-center relative">
       {isGameFinished && <GameCompletionOverlay isSuccess={score > 3} onComplete={() => onComplete(score * 20)} />}
      <h3 className="text-xl font-bold mb-6 text-slate-200">Complete a frase</h3>
      <p className="text-2xl my-8 bg-slate-700/50 p-6 rounded-lg min-h-[8rem] flex items-center justify-center">
        {currentQuestion.sentence}
      </p>
      <div className="grid grid-cols-2 gap-4">
        {options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary" className="text-xl">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default LinguisticGame;