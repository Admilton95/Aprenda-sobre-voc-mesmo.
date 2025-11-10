import React from 'react';
import { useTTS } from '../../contexts/TTSContext';
import { Volume2, Square } from 'lucide-react';

interface TTSButtonProps {
  text: string;
  className?: string;
}

const TTSButton: React.FC<TTSButtonProps> = ({ text, className = '' }) => {
  const { speak, cancel, isSpeaking, speakingText } = useTTS();
  const isCurrentlySpeakingThis = isSpeaking && speakingText === text;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (isCurrentlySpeakingThis) {
      cancel();
    } else {
      speak(text);
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={isCurrentlySpeakingThis ? "Parar leitura" : "Ouvir texto"}
      className={`inline-flex items-center justify-center p-1 rounded-full transition-colors duration-200 text-slate-500 hover:bg-slate-200 hover:text-slate-700 ${className}`}
    >
      {isCurrentlySpeakingThis ? <Square className="w-4 h-4 text-red-500 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
    </button>
  );
};

export default TTSButton;