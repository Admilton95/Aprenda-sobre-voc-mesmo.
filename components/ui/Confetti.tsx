import React from 'react';

const Confetti: React.FC = () => {
    const confettiCount = 70;
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#ffeb3b', '#ffc107', '#ff9800'];

    return (
        <>
            <style>{`
              .confetti-piece {
                position: absolute;
                width: 10px;
                height: 20px;
                top: -50px;
                opacity: 0;
                animation: fall 5s linear infinite;
              }

              @keyframes fall {
                0% {
                  transform: translateY(0) rotate(0deg);
                  opacity: 1;
                }
                100% {
                  transform: translateY(110vh) rotate(720deg);
                  opacity: 0;
                }
              }
            `}</style>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                {[...Array(confettiCount)].map((_, i) => (
                    <div
                        key={i}
                        className="confetti-piece"
                        style={{
                            left: `${Math.random() * 100}%`,
                            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                            animationDelay: `${Math.random() * 4}s`,
                            transform: `rotate(${Math.random() * 360}deg)`
                        }}
                    />
                ))}
            </div>
        </>
    );
};

export default Confetti;
