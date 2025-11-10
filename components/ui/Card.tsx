import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/60 backdrop-blur-xl border border-white/30 rounded-2xl shadow-xl p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
};

export default Card;