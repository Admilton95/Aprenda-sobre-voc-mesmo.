import React, { useState, useEffect } from 'react';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const GAME_DURATION = 15; // seconds

const KinestheticGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [targets, setTargets] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [hitEffects, setHitEffects] = useState<{ id: number; index: number }[]>([]);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsGameFinished(true);
      return;
    }

    const gameTimer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    const targetTimer = setInterval(() => {
      const newTarget = Math.floor(Math.random() * 9);
      setTargets(prev => {
        const next = [...prev, newTarget];
        if (next.length > 3) return next.slice(1);
        return next;
      });
    }, 800);

    return () => {
      clearInterval(gameTimer);
      clearInterval(targetTimer);
    };
  }, [timeLeft]);
  
  const triggerHitEffect = (index: number) => {
    const newEffect = { id: Date.now(), index };
    setHitEffects(prev => [...prev, newEffect]);
    setTimeout(() => {
        setHitEffects(prev => prev.filter(e => e.id !== newEffect.id));
    }, 500); // Duration of the animation
  };
  
  const triggerShake = () => {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 300);
  };

  const handleClick = (index: number) => {
    const isHit = targets.includes(index);
    playSound(isHit);
    if (isHit) {
      setScore(s => s + 1);
      setTargets(t => t.filter(i => i !== index));
      triggerHitEffect(index);
    } else {
      setScore(s => Math.max(0, s-1));
      triggerShake();
    }
  };

  return (
    <div className="text-center flex flex-col items-center relative">
       {isGameFinished && <GameCompletionOverlay isSuccess={score > 10} onComplete={() => onComplete(score * 5)} />}
      <div className="w-full flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-200">Toque nos círculos!</h3>
        <div className="text-lg font-mono">Pontos: {score} | Tempo: {timeLeft}s</div>
      </div>
      <div className={`w-80 h-80 bg-slate-700/50 rounded-lg grid grid-cols-3 gap-2 p-2 relative ${isShaking ? 'animate-shake' : ''}`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-full h-full flex items-center justify-center relative" onClick={() => handleClick(-1)}>
            {targets.includes(i) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(i);
                }}
                className="w-20 h-20 bg-red-500 rounded-full animate-pulse transform hover:scale-110 transition-transform z-10"
              />
            )}
            {hitEffects.filter(e => e.index === i).map(effect => (
              <div key={effect.id} className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border-4 border-white animate-ping"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KinestheticGame;