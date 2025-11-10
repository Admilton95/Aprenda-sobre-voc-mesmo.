import React, { useState, useEffect } from 'react';

interface ColorSequenceGameProps {
  onGameEnd: (result: { score: number; durationSeconds: number }) => void;
  sequenceLength: number;
}

const COLORS = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
const SOUND_FREQUENCIES = [261.63, 329.63, 392.00, 440.00]; // C4, E4, G4, A4

const ColorSequenceGame: React.FC<ColorSequenceGameProps> = ({ onGameEnd, sequenceLength }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [gameState, setGameState] = useState<'watching' | 'playing' | 'gameover'>('watching');
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    setAudioContext(new (window.AudioContext || (window as any).webkitAudioContext)());
    const newSequence = Array.from({ length: sequenceLength }, () => Math.floor(Math.random() * COLORS.length));
    setSequence(newSequence);
  }, [sequenceLength]);

  useEffect(() => {
    if (sequence.length > 0) {
      playSequence();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence]);
  
  const playSound = (index: number, duration = 0.3) => {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(SOUND_FREQUENCIES[index], audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + duration);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  };

  const playSequence = () => {
    setGameState('watching');
    let i = 0;
    const interval = setInterval(() => {
      setActiveButton(sequence[i]);
      playSound(sequence[i]);
      setTimeout(() => setActiveButton(null), 400);
      i++;
      if (i >= sequence.length) {
        clearInterval(interval);
        setGameState('playing');
        setStartTime(Date.now());
      }
    }, 700);
  };

  const handlePlayerInput = (index: number) => {
    if (gameState !== 'playing') return;
    
    playSound(index);
    const newPlayerSequence = [...playerSequence, index];
    setPlayerSequence(newPlayerSequence);
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);

    if (sequence[newPlayerSequence.length - 1] !== index) {
      setGameState('gameover');
      onGameEnd({ score: Math.round((playerSequence.length / sequence.length) * 50), durationSeconds });
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      const score = Math.max(100 - durationSeconds, 20);
      onGameEnd({ score, durationSeconds });
    }
  };

  return (
    <div className="w-full max-w-xs mx-auto">
        <p className="text-center font-semibold mb-4 h-6">
            {gameState === 'watching' && 'Observe a sequência...'}
            {gameState === 'playing' && 'Sua vez!'}
        </p>
      <div className="grid grid-cols-2 gap-4">
        {COLORS.map((color, index) => (
          <button
            key={index}
            onClick={() => handlePlayerInput(index)}
            disabled={gameState !== 'playing'}
            className={`w-24 h-24 rounded-lg transition-all duration-200 ${color} ${activeButton === index ? 'opacity-100 ring-4 ring-white' : 'opacity-70'} disabled:opacity-50`}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSequenceGame;
