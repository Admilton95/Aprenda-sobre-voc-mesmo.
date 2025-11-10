import React, { useState, useEffect } from 'react';
import { TestResult, UserProfile, IntelligenceType } from '../../types';
import { getPersonalizedRecommendations } from '../../services/geminiService';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Loader from '../ui/Loader';
import TTSButton from '../ui/TTSButton';

interface RecommendationsScreenProps {
  results: TestResult[];
  profile: UserProfile;
  toDevelop: IntelligenceType[];
  onRestart: () => void;
  onGoToTrain: () => void;
  isGuest: boolean;
  onRegister: () => void;
  onBackToHome: () => void;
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

const RecommendationsScreen: React.FC<RecommendationsScreenProps> = ({ results, profile, toDevelop, onRestart, onGoToTrain, isGuest, onRegister, onBackToHome }) => {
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
        <p className="text-slate-600 mb-6">{error}</p>
        <Button onClick={onRestart}>Tentar Novamente</Button>
      </Card>
    );
  }

  const { introduction, strengthen_highest, develop_chosen, profession_suggestions, conclusion } = recommendations;

  return (
    <Card className="animate-fade-in-up space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center gap-2">
          Seu Plano de Desenvolvimento Pessoal
          <TTSButton text="Seu Plano de Desenvolvimento Pessoal" />
        </h2>
        <p className="text-center text-slate-600 flex items-center justify-center gap-2">
            {introduction.replace('{name}', profile.name)}
            <TTSButton text={introduction.replace('{name}', profile.name)} />
        </p>
      </div>

      <div className="bg-slate-100/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-cyan-600 mb-3 flex items-center gap-2">
            {strengthen_highest.title}
            <TTSButton text={strengthen_highest.title} />
        </h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          {strengthen_highest.suggestions.map((s, i) => <li key={i} className="flex items-center gap-2">{s} <TTSButton text={s} /></li>)}
        </ul>
      </div>

      <div className="bg-slate-100/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-amber-600 mb-4 flex items-center gap-2">
            {develop_chosen.title}
            <TTSButton text={develop_chosen.title}/>
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <h4 className="font-semibold text-lg text-slate-700 mb-2 flex items-center gap-2">
                    {develop_chosen.intelligence_1.name}
                    <TTSButton text={develop_chosen.intelligence_1.name} />
                </h4>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  {develop_chosen.intelligence_1.suggestions.map((s, i) => <li key={i} className="flex items-center gap-2">{s} <TTSButton text={s} /></li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-lg text-slate-700 mb-2 flex items-center gap-2">
                    {develop_chosen.intelligence_2.name}
                    <TTSButton text={develop_chosen.intelligence_2.name} />
                </h4>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  {develop_chosen.intelligence_2.suggestions.map((s, i) => <li key={i} className="flex items-center gap-2">{s} <TTSButton text={s} /></li>)}
                </ul>
            </div>
        </div>
      </div>
      
      <div className="bg-slate-100/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-lime-600 mb-3 flex items-center gap-2">
            {profession_suggestions.title}
            <TTSButton text={profession_suggestions.title} />
        </h3>
        <div className="space-y-3">
        {profession_suggestions.professions.map((p, i) => (
            <div key={i} className="flex items-center gap-2">
                <p><strong className="text-slate-700">{p.name}:</strong> <span className="text-slate-600">{p.description}</span></p>
                <TTSButton text={`${p.name}: ${p.description}`} />
            </div>
        ))}
        </div>
      </div>

      <p className="text-center text-slate-600 pt-4 flex items-center justify-center gap-2">
        {conclusion}
        <TTSButton text={conclusion} />
      </p>

      <div className="text-center pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
        {isGuest ? (
            <>
                <Button onClick={onRegister} size="lg">Cadastre-se para Salvar</Button>
                <Button onClick={onBackToHome} variant="secondary">Voltar ao Início</Button>
            </>
        ) : (
            <>
                <Button onClick={onGoToTrain} size="lg">Ir para o Modo Treino</Button>
                <Button onClick={onRestart} variant="secondary">Refazer o Teste</Button>
            </>
        )}
      </div>
    </Card>
  );
};

export default RecommendationsScreen;