import React, { useMemo, useState } from 'react';
import ColorSequenceGame from './ColorSequenceGame';
import { GameResult, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
}

const getSequenceLength = (ageGroup: AgeGroup, difficulty: Difficulty) => {
    const baseLength = {
        'child': 3,
        'pre-teen': 4,
        'teen': 5,
        'young-adult': 6,
        'adult': 7,
    };
    return baseLength[ageGroup] + (difficulty === 'expert' ? 2 : 0);
};

const MusicalGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const sequenceLength = useMemo(() => getSequenceLength(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());

  const handleGameEnd = (result: { score: number; }) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    onGameEnd({ score: result.score, durationSeconds });
  };

  return (
    <div className="text-center p-4">
      <p className="text-lg font-semibold text-slate-700 mb-6">Memorize e repita a sequência de sons</p>
      <ColorSequenceGame onGameEnd={handleGameEnd} sequenceLength={sequenceLength} />
    </div>
  );
};

export default MusicalGame;