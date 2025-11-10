import React, { useState, useMemo } from 'react';
import { GameResult, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';
import { Square, Circle, Triangle, Star } from 'lucide-react';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
}

const ICONS = [Square, Circle, Triangle, Star];
const SIZES = ['w-8 h-8', 'w-12 h-12', 'w-16 h-16'];

const generateChallenge = (ageGroup: AgeGroup, difficulty: Difficulty) => {
    const getNumItems = () => {
        const base = { child: 4, 'pre-teen': 6, teen: 9, 'young-adult': 9, adult: 9 };
        const expertBonus = { child: 2, 'pre-teen': 3, teen: 7, 'young-adult': 7, adult: 7 };
        return base[ageGroup] + (difficulty === 'expert' ? expertBonus[ageGroup] : 0);
    }
    const numItems = getNumItems();
    const items = [];
    const baseIconIndex = Math.floor(Math.random() * ICONS.length);
    const baseColor = 'text-blue-500';
    const oddColor = 'text-red-500';

    const oddOneOutIndex = Math.floor(Math.random() * numItems);
    
    for (let i = 0; i < numItems; i++) {
        items.push({
            Icon: ICONS[baseIconIndex],
            color: i === oddOneOutIndex ? oddColor : baseColor,
            size: SIZES[Math.floor(Math.random() * SIZES.length)],
            id: i,
        });
    }

    return { items, oddOneOutIndex };
};


const SpatialGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const challenge = useMemo(() => generateChallenge(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());

  const handleAnswer = (index: number) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    const isCorrect = index === challenge.oddOneOutIndex;
    const score = isCorrect ? Math.max(100 - durationSeconds * 4, 20) : 10;
    onGameEnd({ score, durationSeconds });
  };
  
  const gridCols = challenge.items.length > 9 ? 'grid-cols-4' : challenge.items.length > 4 ? 'grid-cols-3' : 'grid-cols-2';

  return (
    <div className="text-center p-4 w-full max-w-md">
      <p className="text-lg font-semibold text-slate-700 mb-6">Encontre a figura diferente</p>
      <div className={`grid ${gridCols} gap-4 bg-slate-100 p-4 rounded-lg`}>
        {challenge.items.map(({ Icon, color, size, id }) => (
          <button
            key={id}
            onClick={() => handleAnswer(id)}
            className="flex justify-center items-center p-2 h-24 rounded-md hover:bg-slate-200 transition-colors"
          >
            <Icon className={`${size} ${color}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpatialGame;