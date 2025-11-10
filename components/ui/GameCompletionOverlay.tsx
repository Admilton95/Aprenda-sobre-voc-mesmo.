import React, { useEffect } from 'react';

interface GameCompletionOverlayProps {
  isSuccess: boolean;
  onComplete: () => void;
}

const GameCompletionOverlay: React.FC<GameCompletionOverlayProps> = ({ isSuccess, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // Wait 2 seconds before proceeding

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 bg-slate-800/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
      {isSuccess ? (
        <>
          <svg className="w-24 h-24 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <h3 className="text-3xl font-bold mt-4 text-slate-100">Muito Bem!</h3>
        </>
      ) : (
        <>
          <svg className="w-24 h-24 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <h3 className="text-3xl font-bold mt-4 text-slate-100">Bom Esforço!</h3>
        </>
      )}
    </div>
  );
};

export default GameCompletionOverlay;