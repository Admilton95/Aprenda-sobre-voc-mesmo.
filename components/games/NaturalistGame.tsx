import React, { useState, useMemo } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const questions = [
  { category: 'Mamífero', image: 'https://picsum.photos/seed/lion/200', answer: 'Leão', options: ['Águia', 'Tubarão', 'Cobra'] },
  { category: 'Árvore Frutífera', image: 'https://picsum.photos/seed/apple_tree/200', answer: 'Macieira', options: ['Pinheiro', 'Coqueiro', 'Samambaia'] },
  { category: 'Inseto', image: 'https://picsum.photos/seed/butterfly/200', answer: 'Borboleta', options: ['Escorpião', 'Aranha', 'Caracol'] },
  { category: 'Fenômeno Natural', image: 'https://picsum.photos/seed/rainbow/200', answer: 'Arco-íris', options: ['Prédio', 'Ponte', 'Estrada'] },
  { category: 'Flor', image: 'https://picsum.photos/seed/rose/200', answer: 'Rosa', options: ['Grama', 'Musgo', 'Cacto'] },
];

const NaturalistGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);

  const shuffledQuestions = useMemo(() => [...questions].sort(() => 0.5 - Math.random()), []);

  const finishGame = (finalScore: number) => {
    setScore(finalScore);
    setIsGameFinished(true);
  }

  const handleAnswer = (option: string) => {
    const isCorrect = option === shuffledQuestions[currentQuestionIndex].answer;
    playSound(isCorrect);
    
    const updatedScore = score + (isCorrect ? 1 : 0);
    
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < shuffledQuestions.length) {
      setScore(updatedScore);
      setCurrentQuestionIndex(nextIndex);
    } else {
      finishGame(updatedScore);
    }
  };

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const options = useMemo(() => 
    [...currentQuestion.options, currentQuestion.answer].sort(() => Math.random() - 0.5), 
    [currentQuestion]
  );

  return (
    <div className="text-center relative">
       {isGameFinished && <GameCompletionOverlay isSuccess={score > 3} onComplete={() => onComplete(score * 20)} />}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Identifique a Imagem</h3>
      <p className="text-lg text-slate-300 mb-6">Qual das opções é um(a) <strong className="text-lime-400">{currentQuestion.category}</strong>?</p>
      <img src={currentQuestion.image} alt={currentQuestion.category} className="w-48 h-48 mx-auto rounded-lg object-cover mb-6" />
      <div className="grid grid-cols-2 gap-4">
        {options.map(opt => (
          <Button key={opt} onClick={() => handleAnswer(opt)} variant="secondary" className="text-xl">
            {opt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default NaturalistGame;