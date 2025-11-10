import React, { useState, useMemo, useEffect } from 'react';
import Button from '../ui/Button';
import { GameResult, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';
import { useTTS } from '../../contexts/TTSContext';
import TTSButton from '../ui/TTSButton';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
}

const getChallenge = (ageGroup: AgeGroup, difficulty: Difficulty) => {
    const challenges = {
        normal: {
            child: { question: "Qual número vem depois? 2, 4, __", options: [5, 6, 8], answer: 6 },
            'pre-teen': { question: "Se A=1, B=2, C=3... Qual a soma de D+E?", options: [7, 8, 9], answer: 9 },
            teen: { question: "Qual é o próximo número na sequência: 1, 4, 9, 16, __?", options: [20, 25, 30], answer: 25 },
            'young-adult': { question: "Se um tijolo pesa 1kg mais meio tijolo, quanto pesa um tijolo e meio?", options: [2, 2.5, 3], answer: 3 },
            adult: { question: "Um pai tem 30 anos a mais que o filho. A soma das idades é 40. Qual a idade do pai?", options: [30, 35, 40], answer: 35 },
        },
        expert: {
            child: { question: "Qual número completa a sequência: 10, 8, 6, __?", options: [2, 4, 5], answer: 4 },
            'pre-teen': { question: "Se ontem foi anteontem de sexta-feira, que dia é amanhã?", options: ["Sábado", "Domingo", "Segunda"], answer: "Domingo" },
            teen: { question: "Qual é o próximo número na sequência de Fibonacci: 1, 1, 2, 3, 5, __?", options: [6, 7, 8], answer: 8 },
            'young-adult': { question: "Numa corrida, você ultrapassa o segundo colocado. Em que posição você fica?", options: ["1º", "2º", "3º"], answer: "2º" },
            adult: { question: "5 gatos pegam 5 ratos em 5 minutos. Quantos gatos são necessários para pegar 100 ratos em 100 minutos?", options: [5, 50, 100], answer: 5 },
        }
    };
    return challenges[difficulty][ageGroup];
};

const LogicalGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const challenge = useMemo(() => getChallenge(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());
  const { speak } = useTTS();

  useEffect(() => {
    speak(challenge.question);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.question]);

  const handleAnswer = (option: number | string) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    const isCorrect = option === challenge.answer;
    const score = isCorrect ? Math.max(100 - durationSeconds * 5, 20) : 10;
    onGameEnd({ score, durationSeconds });
  };

  return (
    <div className="text-center p-4">
      <p className="text-lg font-semibold text-slate-700 mb-6 flex items-center justify-center gap-2">
        {challenge.question}
        <TTSButton text={challenge.question} />
      </p>
      <div className="grid grid-cols-3 gap-4">
        {challenge.options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)}>
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default LogicalGame;