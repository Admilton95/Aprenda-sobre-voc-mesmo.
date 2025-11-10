import React, { useState, useMemo } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const sequences = [
  { sequence: [2, 4, 6, 8], answer: 10, options: [9, 12, 7] },
  { sequence: [1, 3, 6, 10], answer: 15, options: [14, 12, 16] },
  { sequence: [5, 10, 15, 20], answer: 25, options: [22, 30, 24] },
  { sequence: [9, 7, 5, 3], answer: 1, options: [0, 2, -1] },
  { sequence: [1, 4, 9, 16], answer: 25, options: [20, 36, 24] },
];

const LogicalGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  
  const shuffledQuestions = useMemo(() => [...sequences].sort(() => 0.5 - Math.random()), []);

  const finishGame = (finalScore: number) => {
    setScore(finalScore);
    setIsGameFinished(true);
  }

  const handleAnswer = (option: number) => {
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
      <h3 className="text-xl font-bold mb-6 text-slate-200">Qual é o próximo número?</h3>
      <div className="flex justify-center items-center space-x-4 text-3xl font-bold my-8 bg-slate-700/50 p-6 rounded-lg min-h-[8rem]">
        {currentQuestion.sequence.map((num, index) => (
          <span key={index}>{num}</span>
        ))}
        <span>?</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary" className="text-2xl">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default LogicalGame;