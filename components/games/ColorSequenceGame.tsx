import React, { useState, useEffect, useCallback } from 'react';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const COLORS = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
const MAX_LEVEL = 7;

const ColorSequenceGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeColor, setActiveColor] = useState<number | null>(null);
  const [isPlayerTurn, setIsPlayerTurn] = useState(false);
  const [level, setLevel] = useState(1);
  const [statusMessage, setStatusMessage] = useState('Memorize a sequência...');
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [showSpeedUp, setShowSpeedUp] = useState(false);

  const flashSpeed = Math.max(200, 700 - level * 50);

  const playSequence = useCallback(() => {
    setIsPlayerTurn(false);
    setStatusMessage('Memorize...');
    sequence.forEach((colorIndex, i) => {
      setTimeout(() => {
        setActiveColor(colorIndex);
        setTimeout(() => setActiveColor(null), flashSpeed - 100);
      }, (i + 1) * flashSpeed);
    });
    setTimeout(() => {
      setIsPlayerTurn(true);
      setStatusMessage('Sua vez!');
    }, (sequence.length + 1) * flashSpeed);
  }, [sequence, flashSpeed]);
  
  useEffect(() => {
    if (level <= MAX_LEVEL && !isPlayerTurn) {
      const newSequence = [...Array(level + 1)].map(() => Math.floor(Math.random() * COLORS.length));
      setSequence(newSequence);
      if (level === 4) { // Speed up at level 4
          setShowSpeedUp(true);
          setTimeout(() => setShowSpeedUp(false), 1500);
      }
    }
  }, [level, isPlayerTurn]);
  
  useEffect(() => {
    if (sequence.length > 0) {
      playSequence();
    }
  }, [sequence, playSequence]);
  
  const finishGame = (finalLevel: number) => {
      setLevel(finalLevel);
      setIsGameFinished(true);
  };

  const handleColorClick = (colorIndex: number) => {
    if (!isPlayerTurn) return;

    const newPlayerSequence = [...playerSequence, colorIndex];
    setPlayerSequence(newPlayerSequence);

    if (sequence[newPlayerSequence.length - 1] !== colorIndex) {
      playSound(false);
      setStatusMessage('Incorreto! Fim de jogo.');
      finishGame(level -1);
      return;
    }
    
    playSound(true);

    if (newPlayerSequence.length === sequence.length) {
      if (level === MAX_LEVEL) {
          setStatusMessage('Parabéns, você completou!');
          finishGame(level);
          return;
      }
      
      setIsPlayerTurn(false);
      setPlayerSequence([]);
      setStatusMessage('Correto! Próximo nível...');
      setTimeout(() => {
          setLevel(prev => prev + 1);
      }, 1000);
    }
  };

  return (
    <div className="text-center relative">
       {isGameFinished && <GameCompletionOverlay isSuccess={level > 3} onComplete={() => onComplete(Math.round((level / MAX_LEVEL) * 100))} />}
       {showSpeedUp && <div className="absolute inset-0 bg-transparent flex items-center justify-center z-20 text-2xl font-bold text-red-400 animate-ping">MAIS RÁPIDO!</div>}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Sequência de Cores</h3>
      <p className="text-lg mb-6 text-slate-300">{statusMessage}</p>
      <div className="grid grid-cols-2 gap-4 w-64 h-64 mx-auto">
        {COLORS.map((color, index) => (
          <button
            key={color}
            onClick={() => handleColorClick(index)}
            disabled={!isPlayerTurn}
            className={`w-full h-full rounded-lg transition-all duration-200 ${color} ${
              activeColor === index ? 'opacity-100 scale-105 ring-4 ring-white' : 'opacity-70'
            } ${isPlayerTurn ? 'hover:opacity-100 cursor-pointer' : 'cursor-default'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSequenceGame;