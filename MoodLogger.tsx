
import React, { useState } from 'react';
import { MoodLog } from '../types';

interface MoodLoggerProps {
  onLog: (log: MoodLog) => void;
}

const moodIcons = [
  { icon: 'fa-sad-tear', label: 'Very Low', color: '#f87171', value: 2 },
  { icon: 'fa-frown', label: 'Low', color: '#fb923c', value: 4 },
  { icon: 'fa-meh', label: 'Neutral', color: '#94a3b8', value: 6 },
  { icon: 'fa-smile', label: 'Good', color: '#60a5fa', value: 8 },
  { icon: 'fa-grin-stars', label: 'Amazing', color: '#34d399', value: 10 },
];

const MoodLogger: React.FC<MoodLoggerProps> = ({ onLog }) => {
  const [mood, setMood] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [stress, setStress] = useState(3);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      onLog({
        id: Date.now().toString(),
        timestamp: Date.now(),
        mood,
        energy,
        stress,
        note
      });
      setNote('');
      setIsSubmitting(false);
    }, 600);
  };

  const getActiveIconIndex = () => {
    if (mood <= 2) return 0;
    if (mood <= 4) return 1;
    if (mood <= 6) return 2;
    if (mood <= 8) return 3;
    return 4;
  };

  const activeIndex = getActiveIconIndex();

  const SliderField = ({ label, value, onChange, min = 1, max = 10, color }: any) => (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-slate-300 ml-1">{label}</label>
        <span className="text-lg font-bold px-3 py-1 bg-white/5 rounded-lg border border-white/5" style={{ color }}>{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
      />
      <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
        <span>Low</span>
        <span>Ideal</span>
        <span>High</span>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white tracking-tight">Daily Reflection</h2>
        <p className="text-slate-400 mt-2">Check in with yourself and capture your state of mind.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Enhanced Mood Icon Row */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-slate-300 text-center mb-6">How would you visualize your mood?</label>
          <div className="flex justify-between items-center px-2">
            {moodIcons.map((m, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setMood(m.value)}
                className={`flex flex-col items-center space-y-2 group transition-all duration-300 transform ${
                  activeIndex === idx ? 'scale-110' : 'opacity-40 hover:opacity-100 hover:scale-105'
                }`}
              >
                <div 
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 border ${
                    activeIndex === idx 
                      ? 'bg-white shadow-xl shadow-blue-500/20 border-white' 
                      : 'bg-white/5 border-white/5 group-hover:bg-white/10'
                  }`}
                  style={{ color: activeIndex === idx ? m.color : '#94a3b8' }}
                >
                  <i className={`fas ${m.icon}`}></i>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest transition-opacity duration-300 ${activeIndex === idx ? 'text-white opacity-100' : 'text-slate-500 opacity-0 group-hover:opacity-100'}`}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10">
          <SliderField label="Detailed Mood Score" value={mood} onChange={setMood} color="#60a5fa" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SliderField label="Energy Level" value={energy} onChange={setEnergy} color="#fbbf24" />
            <SliderField label="Stress Level" value={stress} onChange={setStress} color="#f87171" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-300 ml-1">Daily Journal Entry</label>
          <textarea
            className="w-full bg-white/5 border border-white/10 text-white rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 focus:bg-white/10 outline-none min-h-[140px] transition-all placeholder-slate-600 resize-none shadow-inner"
            placeholder="Write down what you're thinking, feeling, or any significant events..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-500/20 transition duration-300 flex items-center justify-center space-x-3 disabled:opacity-50 transform hover:-translate-y-1 active:scale-95"
        >
          {isSubmitting ? (
            <i className="fas fa-circle-notch fa-spin text-xl"></i>
          ) : (
            <>
              <i className="fas fa-feather-alt"></i>
              <span>Save Today's Reflection</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default MoodLogger;
