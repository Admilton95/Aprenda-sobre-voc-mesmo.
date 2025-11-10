
import React, { useState, useEffect } from 'react';
import { TestResult, UserProfile, IntelligenceType } from '../../types';
import { getPersonalizedRecommendations } from '../../services/geminiService';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

interface RecommendationsScreenProps {
  results: TestResult[];
  profile: UserProfile;
  toDevelop: IntelligenceType[];
  onRestart: () => void;
}

interface Recommendations {
  introduction: string;
  strengthen_highest: {
    title: string;
    suggestions: string[];
  };
  develop_chosen: {
    title: string;
    intelligence_1: { name: string; suggestions: string[]; };
    intelligence_2: { name: string; suggestions: string[]; };
  };
  profession_suggestions: {
    title: string;
    professions: { name: string; description: string; }[];
  };
  conclusion: string;
}

const RecommendationsScreen: React.FC<RecommendationsScreenProps> = ({ results, profile, toDevelop, onRestart }) => {
  const [recommendations, setRecommendations] = useState<Recommendations | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError(null);
        const resultText = await getPersonalizedRecommendations(profile, results, toDevelop);
        const parsedResult = JSON.parse(resultText);
        setRecommendations(parsedResult);
      } catch (e) {
        console.error("Failed to get recommendations:", e);
        setError("Não foi possível gerar suas recomendações. Por favor, tente novamente.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <Card className="text-center">
        <Loader text="Analisando seu perfil e gerando recomendações personalizadas..." />
      </Card>
    );
  }

  if (error || !recommendations) {
    return (
      <Card className="text-center animate-fade-in">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Ocorreu um erro</h2>
        <p className="text-slate-300 mb-6">{error}</p>
        <Button onClick={onRestart}>Tentar Novamente</Button>
      </Card>
    );
  }

  const { introduction, strengthen_highest, develop_chosen, profession_suggestions, conclusion } = recommendations;

  return (
    <Card className="animate-fade-in-up space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
          Seu Plano de Desenvolvimento Pessoal
        </h2>
        <p className="text-center text-slate-300">{introduction.replace('{name}', profile.name)}</p>
      </div>

      <div className="bg-slate-700/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-cyan-300 mb-3">{strengthen_highest.title}</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-300">
          {strengthen_highest.suggestions.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>

      <div className="bg-slate-700/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-amber-300 mb-4">{develop_chosen.title}</h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <h4 className="font-semibold text-lg text-slate-200 mb-2">{develop_chosen.intelligence_1.name}</h4>
                <ul className="list-disc list-inside space-y-2 text-slate-300">
                  {develop_chosen.intelligence_1.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-lg text-slate-200 mb-2">{develop_chosen.intelligence_2.name}</h4>
                <ul className="list-disc list-inside space-y-2 text-slate-300">
                  {develop_chosen.intelligence_2.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
            </div>
        </div>
      </div>
      
      <div className="bg-slate-700/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-lime-300 mb-3">{profession_suggestions.title}</h3>
        <div className="space-y-3">
        {profession_suggestions.professions.map((p, i) => (
            <div key={i}>
                <p><strong className="text-slate-200">{p.name}:</strong> <span className="text-slate-300">{p.description}</span></p>
            </div>
        ))}
        </div>
      </div>

      <p className="text-center text-slate-300 pt-4">{conclusion}</p>

      <div className="text-center pt-6">
        <Button onClick={onRestart} variant="secondary">Refazer o Teste</Button>
      </div>
    </Card>
  );
};

export default RecommendationsScreen;
