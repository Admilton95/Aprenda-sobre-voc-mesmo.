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
            child: { question: "Qual palavra rima com 'PÃO'?", options: ["MÃO", "PÉ", "SOL"], answer: "MÃO" },
            'pre-teen': { question: "Qual é o sinônimo de 'FELIZ'?", options: ["Triste", "Alegre", "Cansado"], answer: "Alegre" },
            teen: { question: "Complete a frase: 'Penso, logo ___.'", options: ["Corro", "Como", "Existo"], answer: "Existo" },
            'young-adult': { question: "O que significa a expressão 'pôr a mão no fogo'?", options: ["Gostar de calor", "Confiar muito em alguém", "Se queimar"], answer: "Confiar muito em alguém" },
            adult: { question: "Qual figura de linguagem está em 'Aquele homem é uma raposa'?", options: ["Metáfora", "Hipérbole", "Ironia"], answer: "Metáfora" },
        },
        expert: {
            child: { question: "Qual é o contrário de 'GRANDE'?", options: ["Pequeno", "Enorme", "Largo"], answer: "Pequeno" },
            'pre-teen': { question: "Qual palavra está escrita incorretamente?", options: ["Excessão", "Viagem", "Consciência"], answer: "Excessão" },
            teen: { question: "O que é um palíndromo?", options: ["Uma palavra engraçada", "Uma frase que insulta", "Lê-se igual de trás pra frente"], answer: "Lê-se igual de trás pra frente" },
            'young-adult': { question: "Qual é o antônimo de 'efêmero'?", options: ["Breve", "Fugaz", "Perene"], answer: "Perene" },
            adult: { question: "Na frase 'O silêncio era um grito', qual a figura de linguagem?", options: ["Paradoxo", "Eufemismo", "Pleonasmo"], answer: "Paradoxo" },
        }
    };
    return challenges[difficulty][ageGroup];
};

const LinguisticGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const challenge = useMemo(() => getChallenge(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());
  const { speak } = useTTS();

  useEffect(() => {
    speak(challenge.question);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.question]);

  const handleAnswer = (option: string) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    const isCorrect = option === challenge.answer;
    const score = isCorrect ? Math.max(100 - durationSeconds * 5, 20) : 10;
    onGameEnd({ score, durationSeconds });
  };

  return (
    <div className="text-center p-4 w-full max-w-lg">
      <p className="text-lg font-semibold text-slate-700 mb-6 flex items-center justify-center gap-2">
        {challenge.question}
        <TTSButton text={challenge.question} />
      </p>
      <div className="grid grid-cols-1 gap-4">
        {challenge.options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default LinguisticGame;