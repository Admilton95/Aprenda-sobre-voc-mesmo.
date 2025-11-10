import React from 'react';
import { TrainingStats } from '../../types';
import { Award, Flame, Target } from 'lucide-react';

interface TrainingStatsHeaderProps {
  stats: TrainingStats;
  dailyGoal: number;
}

const TrainingStatsHeader: React.FC<TrainingStatsHeaderProps> = ({ stats, dailyGoal }) => {
  return (
    <div className="w-full bg-white/60 backdrop-blur-sm p-3 rounded-lg mb-4 flex justify-around items-center text-center border border-slate-300 animate-fade-in-down">
      <div className="flex items-center gap-2">
        <Award className="w-6 h-6 text-amber-500" />
        <div>
          <p className="font-bold text-lg text-slate-800">{stats.xp}</p>
          <p className="text-xs text-slate-500">XP</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Flame className="w-6 h-6 text-orange-500" />
        <div>
          <p className="font-bold text-lg text-slate-800">{stats.streak}</p>
          <p className="text-xs text-slate-500">Ofensiva</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Target className="w-6 h-6 text-green-500" />
        <div>
          <p className="font-bold text-lg text-slate-800">{stats.gamesToday}/{dailyGoal}</p>
          <p className="text-xs text-slate-500">Meta Diária</p>
        </div>
      </div>
    </div>
  );
};

export default TrainingStatsHeader;
