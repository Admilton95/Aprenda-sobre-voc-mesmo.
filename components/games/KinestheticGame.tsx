import React, { useState, useEffect } from 'react';
import { GameResult, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
}

const KinestheticGame: React.FC<GameProps> = ({ onGameEnd, difficulty }) => {
    const [gameState, setGameState] = useState<'waiting' | 'ready' | 'active' | 'done'>('waiting');
    const [startTime, setStartTime] = useState(0);

    useEffect(() => {
        if (gameState === 'waiting') {
            const timeout = setTimeout(() => {
                setGameState('ready');
            }, 1000 + Math.random() * 3000);
            return () => clearTimeout(timeout);
        }
        if (gameState === 'ready') {
            setStartTime(Date.now());
            setGameState('active');
        }
    }, [gameState]);

    const handleClick = () => {
        if (gameState === 'active') {
            const reactionTime = Date.now() - startTime;
            const baseScore = difficulty === 'expert'
                ? Math.max(10, 100 - Math.floor((reactionTime - 100) / 4))
                : Math.max(10, 100 - Math.floor((reactionTime - 150) / 5));
            
            setGameState('done');
            onGameEnd({ score: Math.min(baseScore, 100), durationSeconds: Math.round(reactionTime/1000) });
        } else if (gameState === 'waiting') {
            setGameState('done');
            onGameEnd({ score: 0, durationSeconds: 0 });
        }
    };

    const getBackgroundColor = () => {
        if (gameState === 'waiting') return 'bg-red-500';
        if (gameState === 'ready' || gameState === 'active') return 'bg-green-500';
        return 'bg-slate-400';
    };

    const getText = () => {
        if (gameState === 'waiting') return 'Espere pelo verde...';
        if (gameState === 'active') return 'Clique AGORA!';
        if (gameState === 'done') return 'Concluído!';
        return '...';
    }

    return (
        <div className="text-center p-4 w-full max-w-md">
            <p className="text-lg font-semibold text-slate-700 mb-6">Teste de Tempo de Reação</p>
            <button onClick={handleClick} disabled={gameState === 'done'} className={`w-full h-48 rounded-lg text-white text-2xl font-bold flex items-center justify-center transition-colors duration-200 ${getBackgroundColor()}`}>
                {getText()}
            </button>
        </div>
    );
};

export default KinestheticGame;