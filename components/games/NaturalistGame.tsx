import React, { useState, useMemo, useEffect } from 'react';
import Button from '../ui/Button';
import { GameResult, Difficulty } from '../../types';
import { AgeGroup } from '../../utils/age';
import { useTTS } from '../../contexts/TTSContext';
import TTSButton from '../ui/TTSButton';
import { Leaf, Fish, Bird, Bug } from 'lucide-react';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
}

const getChallenge = (ageGroup: AgeGroup, difficulty: Difficulty) => {
    const challenges = {
        normal: {
            child: { q: "Qual destes animais vive na água?", o: ["Pássaro", "Peixe", "Formiga"], answer: "Peixe" },
            'pre-teen': { q: "Qual destas árvores dá maçãs?", o: ["Laranjeira", "Macieira", "Bananeira"], answer: "Macieira" },
            teen: { q: "Qual destes animais é um mamífero?", o: ["Tubarão", "Pinguim", "Baleia"], answer: "Baleia" },
            'young-adult': { q: "Qual processo as plantas usam para criar seu próprio alimento?", o: ["Respiração", "Fotossíntese", "Digestão"], answer: "Fotossíntese" },
            adult: { q: "Em qual bioma brasileiro encontramos a onça-pintada com mais frequência?", o: ["Pampa", "Caatinga", "Pantanal"], answer: "Pantanal" },
        },
        expert: {
            child: { q: "Qual destes animais é um inseto?", o: ["Aranha", "Minhoca", "Joaninha"], answer: "Joaninha" },
            'pre-teen': { q: "De qual parte da planta nasce o fruto?", o: ["Raiz", "Folha", "Flor"], answer: "Flor" },
            teen: { q: "Qual destes animais é um réptil?", o: ["Sapo", "Tartaruga", "Tubarão"], answer: "Tartaruga" },
            'young-adult': { q: "Qual o nome do fenômeno onde uma espécie se assemelha a outra para proteção?", o: ["Camuflagem", "Mimetismo", "Simbiosel"], answer: "Mimetismo" },
            adult: { q: "Qual é o maior animal do mundo?", o: ["Elefante Africano", "Tubarão-Baleia", "Baleia-Azul"], answer: "Baleia-Azul" },
        }
    };
    return challenges[difficulty][ageGroup];
};

const NaturalistGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const challenge = useMemo(() => getChallenge(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());
  const { speak } = useTTS();

  useEffect(() => {
    speak(challenge.q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.q]);

  const handleAnswer = (option: string) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    const isCorrect = option === challenge.answer;
    const score = isCorrect ? Math.max(100 - durationSeconds * 5, 20) : 10;
    onGameEnd({ score, durationSeconds });
  };

  return (
    <div className="text-center p-4 w-full max-w-lg">
      <div className="flex justify-center gap-4 mb-6 text-lime-500">
        <Leaf className="w-8 h-8" />
        <Fish className="w-8 h-8" />
        <Bird className="w-8 h-8" />
        <Bug className="w-8 h-8" />
      </div>
      <p className="text-lg font-semibold text-slate-700 mb-6 flex items-center justify-center gap-2">
        {challenge.q}
        <TTSButton text={challenge.q} />
      </p>
      <div className="grid grid-cols-1 gap-4">
        {challenge.o.map(opt => <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary">{opt}</Button>)}
      </div>
    </div>
  );
};

export default NaturalistGame;