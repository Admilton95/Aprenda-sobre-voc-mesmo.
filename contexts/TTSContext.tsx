import React, { createContext, useState, useEffect, useCallback, useContext, ReactNode } from 'react';

interface TTSContextType {
  speak: (text: string) => void;
  cancel: () => void;
  toggleTTS: () => void;
  isSpeaking: boolean;
  isEnabled: boolean;
  speakingText: string | null;
}

const TTSContext = createContext<TTSContextType | undefined>(undefined);

export const TTSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const ptVoice = voices.find(v => v.lang === 'pt-BR');
      setVoice(ptVoice || voices.find(v => v.lang.startsWith('pt')) || voices[0]);
    };
    
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      window.speechSynthesis.cancel();
    }
  }, []);
  
  const speak = useCallback((text: string) => {
    if (!voice || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = 'pt-BR';
    utterance.onstart = () => {
      setIsSpeaking(true);
      setSpeakingText(text);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingText(null);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeakingText(null);
    };
    
    window.speechSynthesis.speak(utterance);
  }, [voice]);
  
  const cancel = useCallback(() => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeakingText(null);
  }, []);
  
  const toggleTTS = useCallback(() => {
    setIsEnabled(prev => {
      if (prev) {
        cancel();
      }
      return !prev;
    });
  }, [cancel]);

  const value = { speak, cancel, toggleTTS, isSpeaking, isEnabled, speakingText };

  return <TTSContext.Provider value={value}>{children}</TTSContext.Provider>;
};

export const useTTS = (): TTSContextType => {
  const context = useContext(TTSContext);
  if (!context) {
    throw new Error('useTTS must be used within a TTSProvider');
  }
  return context;
};