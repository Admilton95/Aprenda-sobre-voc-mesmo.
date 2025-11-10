import React, { useState, useCallback, useEffect } from 'react';
import { IntelligenceType } from '../../types';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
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

interface TestScreenProps {
  intelligence: IntelligenceType;
  onComplete: (intelligence: IntelligenceType, score: number) => void;
  progress: number;
}

const TestScreen: React.FC<TestScreenProps> = ({ intelligence, onComplete, progress }) => {
  const { icon: Icon, color, description } = INTELLIGENCE_DATA[intelligence];
  const [spatialGameType, setSpatialGameType] = useState<'grid' | 'color'>('grid');

  useEffect(() => {
    // When the intelligence is Spatial, randomly pick one of the two games.
    // This runs only when the `intelligence` prop changes to Spatial.
    if (intelligence === IntelligenceType.Spatial) {
      setSpatialGameType(Math.random() < 0.5 ? 'grid' : 'color');
    }
  }, [intelligence]);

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
    
    oscillator.frequency.setValueAtTime(isCorrect ? 523.25 : 261.63, audioContext.currentTime); // C5 for correct, C4 for incorrect
    oscillator.type = isCorrect ? 'sine' : 'square';
    
    oscillator.start(audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.3);
    oscillator.stop(audioContext.currentTime + 0.3);
  }, [audioContext]);

  const renderGame = () => {
    const props = { 
      onComplete: (score: number) => onComplete(intelligence, score),
      playSound: playFeedbackSound
    };
    switch (intelligence) {
      case IntelligenceType.Logical:
        return <LogicalGame {...props} />;
      case IntelligenceType.Linguistic:
        return <LinguisticGame {...props} />;
      case IntelligenceType.Spatial:
        // Render the randomly selected spatial game
        return spatialGameType === 'grid' 
          ? <SpatialGame {...props} /> 
          : <ColorSequenceGame {...props} />;
      case IntelligenceType.Kinesthetic:
        return <KinestheticGame {...props} />;
      case IntelligenceType.Musical:
        return <MusicalGame onComplete={props.onComplete} />; // Musical game has its own sounds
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
    <div className="w-full animate-fade-in">
        <div className="mb-6">
            <ProgressBar progress={progress} />
        </div>
        <Card key={intelligence} className="animate-fade-in">
            <div className="flex flex-col md:flex-row items-center justify-between mb-6 pb-4 border-b border-slate-700">
                <div className="flex items-center gap-4">
                    <Icon className={`w-12 h-12 ${color}`} />
                    <div>
                        <h2 className={`text-3xl font-bold ${color}`}>{intelligence}</h2>
                        <p className="text-slate-400 text-sm hidden md:block">{description}</p>
                    </div>
                </div>
            </div>
            <div className="mt-4">
                {renderGame()}
            </div>
        </Card>
    </div>
  );
};

export default TestScreen;