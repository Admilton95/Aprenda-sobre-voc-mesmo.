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
            child: { q: "Seu amigo caiu e se machucou. O que você faz?", o: ["Chama um adulto", "Ri dele", "Ignora"], best: "Chama um adulto" },
            'pre-teen': { q: "Você vê um colega novo sozinho no recreio. O que você faz?", o: ["Convida para brincar", "Finge que não viu", "Conta para seus amigos"], best: "Convida para brincar" },
            teen: { q: "Seu amigo está triste por uma nota baixa. O que você diz?", o: ["'Você não estudou?'", "'Acontece, vamos melhorar na próxima.'", "'Pelo menos não fui eu.'"], best: "'Acontece, vamos melhorar na próxima.'" },
            'young-adult': { q: "Um colega de trabalho leva o crédito por sua ideia. Como você reage?", o: ["Confronta publicamente", "Fala com ele em particular", "Não faz nada"], best: "Fala com ele em particular" },
            adult: { q: "Seu parceiro(a) teve um dia ruim. O que você faz para ajudar?", o: ["Oferece para ouvir", "Dá espaço", "Tenta resolver o problema dele(a)"], best: "Oferece para ouvir" },
        },
        expert: {
            child: { q: "Seu amigo pegou seu brinquedo sem pedir. O que você faz?", o: ["Pega de volta à força", "Chora", "Pede o brinquedo de volta"], best: "Pede o brinquedo de volta" },
            'pre-teen': { q: "Dois amigos seus estão discutindo. O que você faz?", o: ["Escolhe um lado", "Tenta ouvir os dois", "Sai de perto"], best: "Tenta ouvir os dois" },
            teen: { q: "Você discorda da opinião popular em seu grupo de amigos. Você...", o: ["Fica quieto(a)", "Expressa sua opinião respeitosamente", "Tenta impor sua visão"], best: "Expressa sua opinião respeitosamente" },
            'young-adult': { q: "Você precisa dar um feedback negativo a um colega. Como você aborda?", o: ["Foca nos erros", "Critica em público", "Elogia o esforço e sugere melhorias"], best: "Elogia o esforço e sugere melhorias" },
            adult: { q: "Um projeto em equipe falha. O líder pergunta quem é o culpado. Você sabe que foi seu amigo. O que você faz?", o: ["Assume a culpa", "Aponta o amigo", "Sugere analisar o processo"], best: "Sugere analisar o processo" },
        }
    };
    return challenges[difficulty][ageGroup];
};

const InterpersonalGame: React.FC<GameProps> = ({ onGameEnd, ageGroup, difficulty }) => {
  const challenge = useMemo(() => getChallenge(ageGroup, difficulty), [ageGroup, difficulty]);
  const [startTime] = useState(Date.now());
  const { speak } = useTTS();

  useEffect(() => {
    speak(challenge.q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.q]);

  const handleAnswer = (option: string) => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);
    const isBest = option === challenge.best;
    const score = isBest ? Math.max(100 - durationSeconds * 5, 40) : 20;
    onGameEnd({ score, durationSeconds });
  };

  return (
    <div className="text-center p-4 w-full max-w-lg">
      <p className="text-lg font-semibold text-slate-700 mb-6 flex items-center justify-center gap-2">
        {challenge.q}
        <TTSButton text={challenge.q} />
      </p>
      <div className="grid grid-cols-1 gap-4">
        {challenge.o.map(opt => <Button key={opt} onClick={() => handleAnswer(opt)} variant="primary">{opt}</Button>)}
      </div>
    </div>
  );
};

export default InterpersonalGame;