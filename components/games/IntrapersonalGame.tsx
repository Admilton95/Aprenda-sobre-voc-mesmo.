import React, { useState } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
  playSound: (isCorrect: boolean) => void;
}

const questions = [
  { question: 'Qual frase descreve melhor como você lida com seus sentimentos?', scores: { 'Eu entendo por que me sinto assim.': 3, 'Às vezes me sinto confuso com eles.': 2, 'Eu tento ignorá-los.': 1 } },
  { question: 'Quando você estabelece uma meta pessoal, o que é mais provável de acontecer?', scores: { 'Eu crio um plano e sigo até o fim.': 3, 'Eu começo animado, mas às vezes desisto.': 2, 'Eu raramente estabeleço metas.': 1 } },
  { question: 'Você se considera bom em identificar seus próprios pontos fortes e fracos?', scores: { 'Sim, tenho uma visão clara sobre isso.': 3, 'Mais ou menos, ainda estou descobrindo.': 2, 'Não, tenho dificuldade em me autoavaliar.': 1 } },
];

const IntrapersonalGame: React.FC<GameProps> = ({ onComplete, playSound }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  
  const finishGame = (finalScore: number) => {
    setTotalScore(finalScore);
    setIsGameFinished(true);
  }

  const handleAnswer = (score: number) => {
    playSound(true); // Play positive sound for any answer
    const newTotalScore = totalScore + score;
    const nextIndex = currentQuestionIndex + 1;
    
    if (nextIndex < questions.length) {
      setTotalScore(newTotalScore);
      setCurrentQuestionIndex(nextIndex);
    } else {
      finishGame(newTotalScore);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const options = Object.entries(currentQuestion.scores);

  return (
    <div className="text-center relative">
      {isGameFinished && <GameCompletionOverlay isSuccess={totalScore > 5} onComplete={() => onComplete(Math.round((totalScore / (questions.length * 3)) * 100))} />}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Autoconhecimento</h3>
      <p className="text-xl my-6 bg-slate-700/50 p-6 rounded-lg min-h-[8rem] flex items-center justify-center">
        {currentQuestion.question}
      </p>
      <div className="flex flex-col gap-4">
        {options.map(([text, score]) => (
          <Button key={text} onClick={() => handleAnswer(score)} variant="secondary" className="text-left whitespace-normal h-auto">
            {text}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default IntrapersonalGame;