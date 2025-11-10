
import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface SelfAssessmentScreenProps {
  onComplete: (answers: Record<string, string>) => void;
}

const questions = [
  { id: 'q1', text: 'Você se sente mais confortável resolvendo problemas lógicos ou ajudando pessoas?', options: { logic: 'Problemas lógicos', people: 'Ajudando pessoas' } },
  { id: 'q2', text: 'Se tivesse uma tarde livre, o que preferiria fazer?', options: { draw: 'Desenhar', sing: 'Cantar', code: 'Programar', sports: 'Praticar esportes' } },
  { id: 'q3', text: 'Você costuma entender bem os sentimentos dos outros?', options: { yes: 'Sim, geralmente', no: 'Não muito', sometimes: 'Às vezes' } },
];

const SelfAssessmentScreen: React.FC<SelfAssessmentScreenProps> = ({ onComplete }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  
  const handleSelect = (questionId: string, optionKey: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionKey }));
  };

  const isComplete = Object.keys(answers).length === questions.length;

  return (
    <Card className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-4 text-slate-100">Autoavaliação Final</h2>
      <p className="text-center text-slate-300 mb-8">
        Suas respostas nos ajudarão a refinar seu perfil de inteligências.
      </p>
      <div className="space-y-8">
        {questions.map((q) => (
          <div key={q.id}>
            <p className="font-semibold text-lg mb-4 text-slate-200">{q.text}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(q.options).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => handleSelect(q.id, key)}
                  className={`p-4 rounded-lg text-left transition-all duration-200 ${
                    answers[q.id] === key
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button onClick={() => onComplete(answers)} disabled={!isComplete}>
          Ver meu Relatório
        </Button>
      </div>
    </Card>
  );
};

export default SelfAssessmentScreen;
