import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TestResult, IntelligenceType } from '../../types';
import { INTELLIGENCE_DATA } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Brain } from 'lucide-react';

interface ReportScreenProps {
  results: TestResult[];
  iqSummary: string;
  onSelectToDevelop: (intelligences: IntelligenceType[]) => void;
}

const ReportScreen: React.FC<ReportScreenProps> = ({ results, iqSummary, onSelectToDevelop }) => {
  const [selected, setSelected] = useState<IntelligenceType[]>([]);

  const highestIntelligence = results[0];
  const lowestIntelligences = results.slice(-2).reverse();

  const toggleSelection = (intelligence: IntelligenceType) => {
    setSelected(prev => {
      if (prev.includes(intelligence)) {
        return prev.filter(i => i !== intelligence);
      }
      if (prev.length < 2) {
        return [...prev, intelligence];
      }
      return prev;
    });
  };

  const chartData = useMemo(() => results.map(r => ({
    name: r.intelligence.split('-')[0],
    score: r.score,
    full: r.intelligence
  })), [results]);

  const chartColors = useMemo(() => results.map(r => {
    const data = Object.values(INTELLIGENCE_DATA).find(d => d.description === INTELLIGENCE_DATA[r.intelligence].description);
    const colorMap: Record<string, string> = {
        'text-cyan-400': '#22d3ee',
        'text-orange-400': '#fb923c',
        'text-purple-400': '#c084fc',
        'text-red-400': '#f87171',
        'text-pink-400': '#f472b6',
        'text-yellow-400': '#facc15',
        'text-green-400': '#4ade80',
        'text-lime-400': '#a3e635'
    };
    return colorMap[data?.color || 'text-cyan-400'] || '#22d3ee';
  }), [results]);

  return (
    <Card className="animate-fade-in-up">
      <h2 className="text-3xl font-bold text-center mb-2 text-slate-100">Seu Relatório de Potencial</h2>
      <p className="text-center text-slate-300 mb-8">Aqui está um resumo do seu perfil de inteligências.</p>

      <div className="h-80 w-full mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" stroke="#94a3b8" tick={{ fill: '#e2e8f0' }} width={110} />
            <Tooltip
                cursor={{fill: 'rgba(255, 255, 255, 0.1)'}}
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem' }}
                labelStyle={{ color: '#e2e8f0' }}
            />
            <Bar dataKey="score" barSize={20} radius={[0, 10, 10, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={chartColors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900/70 p-6 rounded-lg mb-8 text-center border border-slate-700">
          <div className="flex items-center justify-center gap-3">
            <Brain className="w-6 h-6 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-200">Resumo do Quociente de Inteligência</h3>
          </div>
          <p className="font-semibold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mt-2">{iqSummary}</p>
          <p className="text-xs text-slate-500 mt-2">Esta é uma classificação qualitativa do seu desempenho geral nos testes.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-700/50 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2 text-cyan-300">⭐ Inteligência mais acentuada:</h3>
            <p className="font-semibold text-xl">{highestIntelligence.intelligence} ({highestIntelligence.score}%)</p>
        </div>
        <div className="bg-slate-700/50 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2 text-amber-300">🌱 Para desenvolver:</h3>
            <ul className="list-disc list-inside">
                {lowestIntelligences.map(i => <li key={i.intelligence} className="font-semibold text-lg">{i.intelligence} ({i.score}%)</li>)}
            </ul>
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-xl font-bold mb-4 text-slate-200">Escolha 2 inteligências para desenvolver</h3>
        <p className="text-slate-400 mb-6">Receba conselhos e sugestões de profissões personalizados.</p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
            {results.map(({ intelligence }) => (
                <button
                    key={intelligence}
                    onClick={() => toggleSelection(intelligence)}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${selected.includes(intelligence) ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-700 border-slate-600 hover:bg-slate-600'}`}
                    disabled={selected.length >= 2 && !selected.includes(intelligence)}
                >
                    {intelligence}
                </button>
            ))}
        </div>
        <Button onClick={() => onSelectToDevelop(selected)} disabled={selected.length !== 2}>
            Obter Recomendações
        </Button>
      </div>

    </Card>
  );
};

export default ReportScreen;