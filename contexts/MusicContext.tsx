import React, { createContext, useState, useCallback, useContext, ReactNode, useRef, useEffect } from 'react';

interface MusicContextType {
  toggleMusic: () => void;
  isPlaying: boolean;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const stopMusic = useCallback(() => {
    if (oscillatorsRef.current.length > 0) {
        oscillatorsRef.current.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {
                // Ignore errors from stopping already stopped oscillators
            }
        });
        oscillatorsRef.current = [];
    }
    if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.00001, audioCtxRef.current.currentTime + 0.5);
    }
  }, []);
  
  const playMusic = useCallback(() => {
    if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const audioCtx = audioCtxRef.current;

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    stopMusic();

    gainNodeRef.current = audioCtx.createGain();
    gainNodeRef.current.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNodeRef.current.connect(audioCtx.destination);
    
    const frequencies = [130.81, 196.00, 261.63]; // C3, G3, C4
    const newOscillators = frequencies.map(freq => {
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.connect(gainNodeRef.current!);
        osc.start();
        return osc;
    });

    oscillatorsRef.current = newOscillators;
    gainNodeRef.current.gain.exponentialRampToValueAtTime(0.03, audioCtx.currentTime + 1);

  }, [stopMusic]);
  
  const toggleMusic = useCallback(() => {
    setIsPlaying(prev => {
        const nextIsPlaying = !prev;
        if (nextIsPlaying) {
            playMusic();
        } else {
            stopMusic();
        }
        return nextIsPlaying;
    });
  }, [playMusic, stopMusic]);

  useEffect(() => {
      return () => {
          stopMusic();
          if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close();
          }
      }
  }, [stopMusic]);

  const value = { toggleMusic, isPlaying };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
};

export const useMusic = (): MusicContextType => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
