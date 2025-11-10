import React from 'react';
import { useMusic } from '../../contexts/MusicContext';
import { Music, Music4 } from 'lucide-react';

const MusicToggleButton: React.FC = () => {
  const { isPlaying, toggleMusic } = useMusic();

  return (
    <button
      onClick={toggleMusic}
      aria-label={isPlaying ? "Parar música de fundo" : "Tocar música de fundo"}
      className="fixed bottom-24 sm:bottom-8 right-4 sm:right-8 z-50 w-12 h-12 bg-white/70 backdrop-blur-xl rounded-full shadow-lg border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-all duration-300 transform hover:scale-110"
    >
      {isPlaying ? <Music4 className="w-6 h-6 animate-pulse" /> : <Music className="w-6 h-6" />}
    </button>
  );
};

export default MusicToggleButton;
