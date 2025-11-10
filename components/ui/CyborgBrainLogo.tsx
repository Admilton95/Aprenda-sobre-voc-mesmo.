
import React from 'react';
import { BrainCircuit } from 'lucide-react';

const CyborgBrainLogo: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex justify-center items-center mb-6 ${className}`}>
        <BrainCircuit className="w-20 h-20 text-blue-500" />
    </div>
  );
};

export default CyborgBrainLogo;
