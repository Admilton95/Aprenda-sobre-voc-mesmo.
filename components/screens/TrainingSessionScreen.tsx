import React, { useState, useCallback } from 'react';
import { IntelligenceType } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { INTELLIGENCE_DATA } from '../../constants';
import LogicalGame from '../games/LogicalGame';
import LinguisticGame from '../games/LinguisticGame';
import SpatialGame from '../games/SpatialGame';
import ColorSequenceGame from '../games/ColorSequenceGame';
import KinestheticGame from '../games/KinestheticGame';
import MusicalGame from '../games/MusicalGame';
import InterpersonalGame from '../games/InterpersonalGame';
import IntrapersonalGame from '../games/IntrapersonalGame';
import NaturalistGame from '../games/NaturalistGame';

interface TrainingSessionScreenProps {
  intelligence: IntelligenceType;
  onExit: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

const TrainingSessionScreen: React.FC<TrainingSessionScreenProps> = ({ intelligence, onExit }) => {
  const { icon: Icon, color, description } = INTELLIGENCE_DATA[intelligence];
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [gameKey, setGameKey] = useState(0); // Used to force-remount the game component
  
  const [audioContext] = useState<AudioContext | null>(() => {
    try {
      return new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported.");
      return null;
    }
  });

  const playFeedbackSound = useCallback((isCorrect: boolean) => {
    if (!audioContext) return;
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(isCorrect ? 523.25 : 261.63, audioContext.currentTime);
    oscillator.type = isCorrect ? 'sine' : 'square';
    oscillator.start(audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.3);
    oscillator.stop(audioContext.currentTime + 0.3);
  }, [audioContext]);
  
  const handleGameComplete = (score: number) => {
    // In training mode, we can just show an alert and allow restarting.
    alert(`Sessão completa! Sua pontuação: ${score}`);
    setGameKey(prev => prev + 1); // Reset the game
  };

  const renderGame = () => {
    const props = { 
      key: gameKey,
      onComplete: handleGameComplete,
      playSound: playFeedbackSound,
      isTrainingMode: true,
      difficulty: difficulty,
    };
    switch (intelligence) {
      case IntelligenceType.Logical:
        return <LogicalGame {...props} />;
      case IntelligenceType.Linguistic:
        return <LinguisticGame {...props} />;
      case IntelligenceType.Spatial:
        return Math.random() < 0.5 
          ? <SpatialGame {...props} /> 
          : <ColorSequenceGame {...props} />;
      case IntelligenceType.Kinesthetic:
        return <KinestheticGame {...props} />;
      case IntelligenceType.Musical:
        return <MusicalGame {...props} onComplete={handleGameComplete} />;
      case IntelligenceType.Interpersonal:
        return <InterpersonalGame {...props} />;
      case IntelligenceType.Intrapersonal:
        return <IntrapersonalGame {...props} />;
      case IntelligenceType.Naturalist:
        return <NaturalistGame {...props} />;
      default:
        return <div>Jogo não encontrado.</div>;
    }
  };

  return (
    <Card className="animate-fade-in w-full">
      <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-700">
        <div className="flex items-center gap-4">
          <Icon className={`w-12 h-12 ${color}`} />
          <div>
            <h2 className={`text-3xl font-bold ${color}`}>{intelligence}</h2>
            <p className="text-slate-400 text-sm hidden md:block">{description}</p>
          </div>
        </div>
        <Button onClick={onExit} variant="ghost" className="px-4 py-2">Sair</Button>
      </div>
      
      <div className="flex justify-center items-center gap-4 mb-6">
        <span className="text-slate-300 font-semibold">Dificuldade:</span>
        {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => (
            <button 
                key={d} 
                onClick={() => { setDifficulty(d); setGameKey(k => k + 1); }}
                className={`px-4 py-1 rounded-full text-sm font-bold transition-colors ${difficulty === d ? 'bg-blue-600 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
        ))}
      </div>

      <div className="mt-4 bg-slate-900/50 p-4 rounded-lg">
        {renderGame()}
      </div>
      
      <div className="text-center mt-6">
          <Button onClick={() => setGameKey(prev => prev + 1)} variant="secondary">
              Reiniciar Jogo
          </Button>
      </div>
    </Card>
  );
};

export default TrainingSessionScreen;