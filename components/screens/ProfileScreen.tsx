import React, { useMemo } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { UserData } from '../../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { User, Award, Brain, HeartPulse, BarChart2, Activity } from 'lucide-react';

interface ProfileScreenProps {
  userData: UserData;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userData, onLogout }) => {
  const lastTest = useMemo(() => {
    if (userData.testHistory.length === 0) return null;
    return userData.testHistory[userData.testHistory.length - 1];
  }, [userData.testHistory]);

  const evolutionChartData = useMemo(() => {
    return userData.testHistory.map(test => ({
        date: new Date(test.date).toLocaleDateString('pt-BR'),
        QI: test.iq,
        "Saúde da Memória": test.memoryHealth,
    }));
  }, [userData.testHistory]);

  return (
    <div>
    <Card className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-slate-800">Meu Perfil</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 bg-slate-100/70 p-6 rounded-lg">
        <div>
          <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center gap-2"><User /> Perfil</h3>
          <p><strong className="font-medium">Nome:</strong> {userData.profile.name}</p>
          <p><strong className="font-medium">Idade:</strong> {userData.profile.age}</p>
           <Button onClick={onLogout} variant="secondary" size="sm" className="mt-4">Sair</Button>
        </div>
        <div>
           <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center gap-2"><Award /> Estatísticas</h3>
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/50 p-4 rounded-lg text-center shadow-md">
                <p className="font-bold text-3xl text-amber-600">{userData.stats.xp}</p>
                <p className="text-sm text-slate-500">XP</p>
              </div>
              <div className="bg-white/50 p-4 rounded-lg text-center shadow-md">
                <p className="font-bold text-3xl text-orange-600">{userData.stats.streak}</p>
                <p className="text-sm text-slate-500">Ofensiva</p>
              </div>
           </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center gap-2"><Activity /> Sua Evolução</h3>
        {evolutionChartData.length > 1 ? (
            <div className="grid md:grid-cols-2 gap-6">
                 <div className="h-64 bg-slate-100/70 p-4 rounded-lg">
                    <p className="font-semibold text-center text-sm mb-2 flex items-center justify-center gap-1"><Brain className="w-4 h-4 text-indigo-500" /> Evolução do QI</p>
                    <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={evolutionChartData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                        <YAxis domain={['dataMin - 10', 'dataMax + 10']} />
                        <Tooltip />
                        <Line type="monotone" dataKey="QI" stroke="#4f46e5" strokeWidth={2} />
                    </LineChart>
                    </ResponsiveContainer>
                </div>
                 <div className="h-64 bg-slate-100/70 p-4 rounded-lg">
                    <p className="font-semibold text-center text-sm mb-2 flex items-center justify-center gap-1"><HeartPulse className="w-4 h-4 text-pink-500" /> Evolução da Memória</p>
                    <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={evolutionChartData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                        <YAxis domain={[0, 100]} unit="%" />
                        <Tooltip />
                        <Line type="monotone" dataKey="Saúde da Memória" stroke="#ec4899" strokeWidth={2} />
                    </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        ) : <p className="text-slate-500">Complete pelo menos dois testes para ver sua evolução.</p>}
      </div>

      <div>
        <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center gap-2"><BarChart2 /> Detalhes do Último Teste</h3>
        {lastTest ? (
          <div className="h-64 bg-slate-100/70 p-4 rounded-lg">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lastTest.results} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <XAxis dataKey="intelligence" tick={false} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : <p className="text-slate-500">Você ainda não completou nenhum teste.</p>}
      </div>

    </Card>
    </div>
  );
};

export default ProfileScreen;