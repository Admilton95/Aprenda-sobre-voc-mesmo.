import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Button from '../ui/Button';
import GameCompletionOverlay from '../ui/GameCompletionOverlay';

interface GameProps {
  onComplete: (score: number) => void;
}

const notes = [
    { freq: 261.63, name: 'C4' }, { freq: 293.66, name: 'D4' },
    { freq: 329.63, name: 'E4' }, { freq: 349.23, name: 'F4' },
    { freq: 392.00, name: 'G4' }, { freq: 440.00, name: 'A4' },
    { freq: 493.88, name: 'B4' }, { freq: 523.25, name: 'C5' },
];

const generateQuestion = () => {
    let index1 = Math.floor(Math.random() * (notes.length - 1));
    let index2 = index1 + 1;
    if (Math.random() > 0.5) {
        [index1, index2] = [index2, index1];
    }
    return { note1: notes[index1], note2: notes[index2] };
}

const MusicalGame: React.FC<GameProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameFinished, setIsGameFinished] = useState(false);
  
  const [audioContext] = useState<AudioContext | null>(() => {
    try {
      return new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) { console.error("Web Audio API is not supported."); return null; }
  });

  const playNote = useCallback((freq: number, startTime: number) => {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0.3, startTime);
    oscillator.frequency.setValueAtTime(freq, startTime);
    oscillator.type = 'sine';
    oscillator.start(startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.4);
    oscillator.stop(startTime + 0.4);
  }, [audioContext]);
  
  const questions = useMemo(() => Array.from({ length: 5 }, generateQuestion), []);
  const currentQuestion = questions[currentQuestionIndex];

  const playSequence = useCallback(() => {
    if (!audioContext) return;
    if (audioContext.state === 'suspended') audioContext.resume();
    setIsPlaying(true);
    const now = audioContext.currentTime;
    playNote(currentQuestion.note1.freq, now);
    playNote(currentQuestion.note2.freq, now + 0.6);
    setTimeout(() => setIsPlaying(false), 1100);
  }, [audioContext, playNote, currentQuestion]);

  useEffect(() => { playSequence(); }, [currentQuestion, playSequence]);
  
  const finishGame = (finalScore: number) => {
      setScore(finalScore);
      setIsGameFinished(true);
  }

  const handleAnswer = (answer: 'higher' | 'lower') => {
    const isCorrect = (answer === 'higher' && currentQuestion.note2.freq > currentQuestion.note1.freq) ||
                      (answer === 'lower' && currentQuestion.note2.freq < currentQuestion.note1.freq);
    
    const updatedScore = score + (isCorrect ? 1 : 0);

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setScore(updatedScore);
      setCurrentQuestionIndex(nextIndex);
    } else {
      finishGame(updatedScore);
    }
  };

  return (
    <div className="text-center relative">
      {isGameFinished && <GameCompletionOverlay isSuccess={score > 3} onComplete={() => onComplete(score * 20)} />}
      <h3 className="text-xl font-bold mb-4 text-slate-200">Discriminação de Tom</h3>
      <p className="text-lg text-slate-300 mb-6">A segunda nota é mais ALTA ou mais BAIXA que a primeira?</p>
      
      <Button onClick={playSequence} disabled={isPlaying} className="mb-8">
        {isPlaying ? 'Ouvindo...' : 'Ouvir Novamente'}
      </Button>
      
      <div className="flex justify-center gap-4">
        <Button onClick={() => handleAnswer('higher')} variant="secondary" className="text-2xl" disabled={isPlaying}>
          Mais Alta
        </Button>
        <Button onClick={() => handleAnswer('lower')} variant="secondary" className="text-2xl" disabled={isPlaying}>
          Mais Baixa
        </Button>
      </div>
    </div>
  );
};

export default MusicalGame;