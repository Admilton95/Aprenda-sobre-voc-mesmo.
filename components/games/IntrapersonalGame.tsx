import React, { useState, useMemo, useEffect } from 'react';
import Button from '../ui/Button';
import { AgeGroup } from '../../utils/age';
import { useTTS } from '../../contexts/TTSContext';
import TTSButton from '../ui/TTSButton';
import Tooltip from '../ui/Tooltip';
import { HelpCircle } from 'lucide-react';
import { GameResult, Difficulty } from '../../types';

interface GameProps {
  onGameEnd: (result: GameResult) => void;
  age: number;
  ageGroup: AgeGroup;
  difficulty: Difficulty; // Prop added for consistency, but won't be used
}

const getQuestionsByAge = (ageGroup: AgeGroup) => {
    const questions = {
        child: [
            {q: "O que te deixa mais feliz?", o: ["Brincar", "Desenhar", "Ouvir música", "Aprender"]},
            {q: "Quando você se sente triste, o que gosta de fazer?", o: ["Ficar sozinho", "Abraçar alguém", "Ver um desenho", "Comer algo gostoso"]},
            {q: "Qual é o seu super-poder dos sonhos?", o: ["Voar", "Ficar invisível", "Super força", "Falar com animais"]},
        ],
        'pre-teen': [
            {q: "Qual destas atividades te faz sentir mais 'você'?", o: ["Resolver um quebra-cabeça", "Escrever uma história", "Praticar um esporte", "Cuidar de um pet"]},
            {q: "Quando você tem um problema na escola, como reage?", o: ["Penso em um plano", "Converso com amigos", "Tento esquecer", "Peço ajuda aos pais"]},
            {q: "O que você mais admira em um amigo?", o: ["Lealdade", "Senso de humor", "Inteligência", "Coragem"]},
        ],
        teen: [
            {q: "Qual destas palavras melhor descreve como você se sente ao iniciar um novo projeto?", o: ["Animado(a)", "Cauteloso(a)", "Nervoso(a)", "Confiante"]},
            {q: "Como você prefere passar seu tempo livre?", o: ["Sozinho(a) com meus pensamentos", "Com amigos próximos", "Aprendendo algo novo", "Relaxando sem pensar"]},
            {q: "O que mais te motiva?", o: ["Reconhecimento externo", "Crescimento pessoal", "Ajudar os outros", "Alcançar uma meta difícil"]},
        ],
        'young-adult': [
            {q: "Ao tomar uma decisão importante, o que você valoriza mais?", o: ["Análise lógica", "Intuição e sentimentos", "Opinião de pessoas de confiança", "Resultados práticos"]},
            {q: "Qual é sua maior força?", o: ["Minha resiliência", "Minha criatividade", "Minha empatia", "Minha disciplina"]},
            {q: "O que significa 'sucesso' para você?", o: ["Estabilidade financeira", "Impacto positivo no mundo", "Realização pessoal", "Liberdade e autonomia"]},
        ],
        adult: [
            {q: "Como você lida com o estresse no trabalho ou na vida pessoal?", o: ["Com organização e planejamento", "Buscando apoio social", "Com introspecção e meditação", "Praticando atividades físicas"]},
            {q: "Qual legado você gostaria de deixar?", o: ["Uma inovação ou descoberta", "Relações fortes e positivas", "Um mundo melhor para os outros", "Um exemplo de autossuperação"]},
            {q: "Ao refletir sobre sua vida, qual sentimento predomina?", o: ["Gratidão", "Ambição", "Contentamento", "Curiosidade pelo futuro"]},
        ]
    };
    return questions[ageGroup];
};

const IntrapersonalGame: React.FC<GameProps> = ({ onGameEnd, ageGroup }) => {
  const questions = useMemo(() => getQuestionsByAge(ageGroup), [ageGroup]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const { speak, isEnabled } = useTTS();
  const [startTime] = useState(Date.now());

  const question = questions[currentQuestion];

  useEffect(() => {
    if (isEnabled) {
        speak(question.q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question, isEnabled]);

  const handleAnswer = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      const durationSeconds = Math.round((Date.now() - startTime) / 1000);
      onGameEnd({ score: 100, durationSeconds });
    }
  };

  const isChild = ageGroup === 'child' || ageGroup === 'pre-teen';

  return (
    <div className="text-center p-4 w-full max-w-lg">
       <div className="flex justify-end mb-2">
            <Tooltip text="Responda às perguntas de auto-reflexão. Não há respostas certas ou erradas; o objetivo é o autoconhecimento.">
                <button aria-label="Instruções do jogo intrapessoal" className="text-slate-400 hover:text-slate-600">
                    <HelpCircle className="w-6 h-6" />
                </button>
            </Tooltip>
        </div>
      <p className={`font-semibold text-slate-700 mb-6 ${isChild ? 'text-xl' : 'text-lg'} flex items-center justify-center gap-2`}>
        {question.q}
        <TTSButton text={question.q} />
      </p>
      <div className={`grid gap-4 ${isChild ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {question.o.map(opt => <Button key={opt} onClick={handleAnswer} variant="secondary" className={isChild ? 'text-lg p-3' : ''}>{opt}</Button>)}
      </div>
       <p className="text-xs text-slate-500 mt-4">Este teste avalia a reflexão. Não há respostas 'certas' ou 'erradas'.</p>
    </div>
  );
};

export default IntrapersonalGame;