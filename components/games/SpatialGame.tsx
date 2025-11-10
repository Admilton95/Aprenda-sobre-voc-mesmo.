import React, { useState, useMemo, useEffect } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const patternLevels = [
    { grid: [['X', 'O'], ['O', '?']], answer: 'X' },
    { grid: [['+', '?'], ['+', '-']], answer: '-' },
    { 
        grid: [['X', 'O', 'X'], ['O', 'X', 'O'], ['X', '?', 'X']],
        answer: 'O',
        options: ['X', '-', '+']
    },
    {
        grid: [['|', '-', '|'], ['-', '?', '-'], ['|', '-', '|']],
        answer: '|',
        options: ['-', '+', 'O']
    },
    {
        grid: [['/', '\\', '/'], ['\\', '/', '\\'], ['?', '\\', '/']],
        answer: '/',
        options: ['\\', '|', '-']
    }
];

const SpatialGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [showDifficultyUp, setShowDifficultyUp] = useState(false);

  const finishGame = (finalScore: number) => {
    setScore(finalScore);
    setIsGameFinished(true);
  };
  
  const handleAnswer = (option: string) => {
    const isCorrect = option === patternLevels[level].answer;
    playSound(isCorrect);
    
    let updatedScore = score;
    if (isCorrect) {
      updatedScore++;
    }

    const nextLevel = level + 1;
    if (nextLevel < patternLevels.length) {
      setScore(updatedScore);
      setLevel(nextLevel);
      if (nextLevel === 2) { // When moving to 3x3 grids
        setShowDifficultyUp(true);
        setTimeout(() => setShowDifficultyUp(false), 1500);
      }
    } else {
      finishGame(updatedScore);
    }
  };
  
  const currentQuestion = patternLevels[level];
  const options = useMemo(() => {
    const baseOptions = currentQuestion.options || ['X', 'O', '+', '-'].filter(op => op !== currentQuestion.answer).slice(0,3);
    return [...baseOptions, currentQuestion.answer].sort(() => Math.random() - 0.5)
  }, [currentQuestion]);
  
  const gridSize = currentQuestion.grid.length === 2 ? 'grid-cols-2 w-32 h-32' : 'grid-cols-3 w-48 h-48';

  return (
    <div className="text-center relative">
      {isGameFinished && <GameCompletionOverlay isSuccess={score > 3} onComplete={() => onComplete(score * 20)} />}
       {showDifficultyUp && <div className="absolute inset-0 bg-transparent flex items-center justify-center z-20 text-2xl font-bold text-yellow-300 animate-pulse">Dificuldade Aumentada!</div>}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Complete o Padrão</h3>
      <div className="flex justify-center my-6">
        <div className={`grid ${gridSize} gap-2 bg-slate-700/50 p-2 rounded-lg`}>
          {currentQuestion.grid.flat().map((cell, index) => (
            <div key={index} className="w-full h-full bg-slate-800 rounded flex items-center justify-center text-3xl font-bold">
              {cell === '?' ? <span className="text-purple-400">?</span> : cell}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary" className="text-3xl">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SpatialGame;