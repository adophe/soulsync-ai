
import React, { useState, useEffect } from 'react';
import { MoodLog, BeliefSystem, AIInsight } from '../types';
import { analyzeMoodPatterns, speakText } from '../services/geminiService';

interface InsightsViewProps {
  logs: MoodLog[];
  beliefSystem: BeliefSystem;
  preferredVoice: string;
}

const InsightsView: React.FC<InsightsViewProps> = ({ logs, beliefSystem, preferredVoice }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(true);

  const loadInsights = async () => {
    if (logs.length === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await analyzeMoodPatterns(logs, beliefSystem);
      setInsight(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInsights();
  }, [logs.length, beliefSystem]);

  if (logs.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-900/40 backdrop-blur-xl rounded-2xl border border-dashed border-slate-700">
        <i className="fas fa-chart-line text-4xl text-slate-700 mb-4"></i>
        <h3 className="text-xl font-bold text-slate-200">Need more data</h3>
        <p className="text-slate-500">Log your mood for a few days to receive AI-powered insights.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-48 bg-slate-800/50 animate-pulse rounded-2xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-slate-800/50 animate-pulse rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* AI Summary Banner */}
      <div className="bg-slate-900/60 backdrop-blur-3xl p-8 rounded-3xl shadow-lg border border-white/10 flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">AI Counselor</span>
            <h2 className="text-2xl font-bold text-slate-100">Your Pattern Analysis</h2>
          </div>
          <p className="text-lg text-slate-300 leading-relaxed italic">
            "{insight?.summary}"
          </p>
          <button 
            onClick={() => insight && speakText(insight.summary, preferredVoice)}
            className="mt-6 text-emerald-400 font-semibold flex items-center space-x-2 hover:text-emerald-300 transition"
          >
            <i className="fas fa-play-circle text-xl"></i>
            <span>Read Summary Aloud</span>
          </button>
        </div>
        <div className="w-full md:w-64 bg-white/5 p-6 rounded-2xl border border-white/10">
          <h4 className="font-bold text-slate-200 text-sm mb-3">Daily Affirmation</h4>
          <p className="text-sm text-slate-400 leading-relaxed italic">
            {insight?.affirmation}
          </p>
        </div>
      </div>

      {/* Actionable Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insight?.recommendations.map((rec, i) => (
          <div key={i} className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-2xl shadow-sm border border-white/10 hover:border-emerald-500/30 hover:bg-white/10 transition">
            <div className="w-8 h-8 bg-emerald-900/30 text-emerald-400 rounded-full flex items-center justify-center mb-4 border border-emerald-800/30">
              <span className="text-sm font-bold">{i + 1}</span>
            </div>
            <h4 className="font-bold text-slate-100 mb-2">Step {i + 1}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{rec}</p>
          </div>
        ))}
      </div>

      {/* Mood Map Visual */}
      <div className="bg-gradient-to-br from-emerald-900/60 to-slate-900/80 backdrop-blur-3xl text-white p-8 rounded-3xl shadow-2xl overflow-hidden relative border border-white/10">
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Emotional Resilience Score</h3>
          <div className="flex items-center space-x-6">
            <div className="text-6xl font-black text-emerald-500">82<span className="text-xl">%</span></div>
            <p className="text-slate-300 opacity-90 max-w-sm">You've shown significant improvement in managing stress over the last 7 days. Consistency is your superpower.</p>
          </div>
        </div>
        <i className="fas fa-shield-heart absolute -bottom-8 -right-8 text-[200px] opacity-5 text-emerald-500"></i>
      </div>
    </div>
  );
};

export default InsightsView;
