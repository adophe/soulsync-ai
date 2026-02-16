
import React, { useState, useEffect } from 'react';
import { BeliefSystem } from '../types';
import { generateDailyInspiration, speakText } from '../services/geminiService';

interface GuidanceViewProps {
  beliefSystem: BeliefSystem;
  preferredVoice: string;
}

const GuidanceView: React.FC<GuidanceViewProps> = ({ beliefSystem, preferredVoice }) => {
  const [inspiration, setInspiration] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const fetchInspiration = async () => {
    setIsLoading(true);
    const text = await generateDailyInspiration(beliefSystem);
    setInspiration(text);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchInspiration();
  }, [beliefSystem]);

  const handleSpeak = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    await speakText(inspiration, preferredVoice);
    setIsSpeaking(false);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-900 p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <i className="fas fa-quote-left text-9xl absolute -top-4 -left-4 text-white"></i>
          </div>
          <h2 className="text-white text-sm font-bold uppercase tracking-[0.2em] mb-4 opacity-70">Daily Inspiration</h2>
          <div className="relative z-10">
            {isLoading ? (
              <div className="animate-pulse flex flex-col items-center space-y-4">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-1/2"></div>
              </div>
            ) : (
              <p className="text-2xl md:text-3xl font-serif italic text-white leading-relaxed">
                "{inspiration}"
              </p>
            )}
          </div>
          <p className="mt-6 text-blue-200 text-sm font-medium opacity-80">— Your Personal Guide</p>
        </div>

        <div className="p-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900">
          <div className="flex items-center space-x-3 text-slate-300">
            <div className="w-10 h-10 bg-green-900/30 text-green-400 rounded-full flex items-center justify-center border border-green-800/30">
              <i className="fas fa-check text-sm"></i>
            </div>
            <span className="text-slate-400 text-sm font-medium">Tailored to {beliefSystem}</span>
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={handleSpeak}
              disabled={isLoading || isSpeaking}
              className="flex items-center space-x-2 px-6 py-3 bg-white text-slate-950 rounded-full hover:bg-slate-100 transition shadow-lg active:transform active:scale-95 disabled:opacity-50 font-bold"
            >
              {isSpeaking ? (
                <i className="fas fa-volume-up animate-pulse text-blue-600"></i>
              ) : (
                <i className="fas fa-play text-slate-950"></i>
              )}
              <span>Listen</span>
            </button>
            
            <button 
              onClick={fetchInspiration}
              disabled={isLoading}
              className="p-3 border border-slate-700 text-slate-400 rounded-full hover:bg-slate-800 transition"
              title="New Inspiration"
            >
              <i className={`fas fa-sync-alt ${isLoading ? 'animate-spin' : ''}`}></i>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-blue-900/10 rounded-2xl border border-blue-900/20">
          <h4 className="font-bold text-blue-300 mb-2">Why this matters?</h4>
          <p className="text-sm text-blue-400 opacity-70">Positive daily affirmations are scientifically proven to rewire neural pathways, helping build resilience against stress and anxiety.</p>
        </div>
        <div className="p-6 bg-indigo-900/10 rounded-2xl border border-indigo-900/20">
          <h4 className="font-bold text-indigo-300 mb-2">Reflect Further</h4>
          <p className="text-sm text-indigo-400 opacity-70">Take 2 minutes to visualize how today's message applies to your current situation. Breathe deeply.</p>
        </div>
      </div>
    </div>
  );
};

export default GuidanceView;
