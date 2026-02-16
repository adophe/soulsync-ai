
import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area 
} from 'recharts';
import { MoodLog, UserProfile } from '../types';

interface DashboardProps {
  logs: MoodLog[];
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ logs, user }) => {
  const chartData = [...logs].sort((a, b) => a.timestamp - b.timestamp).map(log => ({
    date: new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    Mood: log.mood,
    Energy: log.energy,
    Stress: log.stress,
  }));

  const latest = logs[logs.length - 1];
  const moodGoal = user.goals?.mood || 8;
  const energyGoal = user.goals?.energy || 7;

  // Calculate percentage towards goal (clamped at 100%)
  const calculateProgress = (current: number, goal: number) => {
    if (!current) return 0;
    return Math.min(Math.round((current / goal) * 100), 100);
  };

  const moodProgress = calculateProgress(latest?.mood || 0, moodGoal);
  const energyProgress = calculateProgress(latest?.energy || 0, energyGoal);

  const StatCard = ({ label, value, goal, icon, colorClass, bgColorClass, progress }: any) => (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl shadow-sm border border-white/5 flex flex-col space-y-4">
      <div className="flex items-center space-x-4">
        <div className={`p-4 ${bgColorClass} ${colorClass} rounded-2xl shadow-inner`}>
          <i className={`fas ${icon} text-xl`}></i>
        </div>
        <div className="flex-1">
          <p className="text-sm text-slate-400 font-medium">{label}</p>
          <div className="flex items-baseline space-x-2">
            <p className="text-2xl font-bold text-white">{value || '-'}/10</p>
            <p className="text-xs text-slate-500">Goal: {goal}</p>
          </div>
        </div>
      </div>
      
      {/* Goal Progress Visualization */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold text-slate-500">
          <span>Progress to Goal</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ease-out ${colorClass.replace('text-', 'bg-')}`} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Current Mood" 
          value={latest?.mood} 
          goal={moodGoal}
          icon="fa-smile" 
          colorClass="text-blue-400" 
          bgColorClass="bg-blue-500/10" 
          progress={moodProgress}
        />
        <StatCard 
          label="Current Energy" 
          value={latest?.energy} 
          goal={energyGoal}
          icon="fa-bolt" 
          colorClass="text-amber-400" 
          bgColorClass="bg-amber-500/10" 
          progress={energyProgress}
        />
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl shadow-sm border border-white/5 flex items-center space-x-4">
          <div className="p-4 bg-red-500/10 text-red-400 rounded-2xl shadow-inner">
            <i className="fas fa-wave-square text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-slate-400 font-medium">Stress Level</p>
            <p className="text-2xl font-bold text-white">{latest?.stress || '-'}/10</p>
          </div>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl shadow-sm border border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h3 className="text-xl font-bold text-white">Emotional Landscape Trends</h3>
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-xs text-slate-400">Mood</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <span className="text-xs text-slate-400">Energy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <span className="text-xs text-slate-400">Stress</span>
            </div>
          </div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dx={-10} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#f1f5f9' }}
              />
              <Area type="monotone" dataKey="Mood" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorMood)" />
              <Area type="monotone" dataKey="Energy" stroke="#fbbf24" strokeWidth={2} fillOpacity={1} fill="url(#colorEnergy)" />
              <Area type="monotone" dataKey="Stress" stroke="#ef4444" strokeWidth={2} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl shadow-sm border border-white/5">
        <h3 className="text-xl font-bold mb-6 text-white">Journal Reflections</h3>
        <div className="space-y-4">
          {logs.slice().reverse().slice(0, 3).map(log => (
            <div key={log.id} className="p-5 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition duration-300">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest opacity-80">
                  {new Date(log.timestamp).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                </span>
                <span className="text-xs bg-white/10 px-3 py-1 rounded-full border border-white/10 text-slate-200">
                  Score: {log.mood}/10
                </span>
              </div>
              <p className="text-slate-300 italic leading-relaxed">"{log.note || 'No notes for today.'}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
