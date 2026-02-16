
import React, { useState } from 'react';
import { BeliefSystem, UserProfile } from '../types';

interface RegisterProps {
  onRegister: (profile: UserProfile) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [beliefSystem, setBeliefSystem] = useState<BeliefSystem>(BeliefSystem.SECULAR);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onRegister({
        name,
        beliefSystem,
        registeredAt: Date.now()
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl p-8 space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600/20 text-blue-400 rounded-2xl mb-6 shadow-inner border border-blue-500/20">
            <i className="fas fa-leaf text-3xl"></i>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">SoulSync AI</h1>
          <p className="text-slate-300 mt-3 text-lg opacity-80">Harmonizing your mind & spirit.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Preferred Name</label>
            <input
              type="text"
              required
              className="mt-1 block w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="e.g. Alex"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Your Guiding Perspective</label>
            <select
              className="mt-1 block w-full bg-slate-800 border border-white/10 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition cursor-pointer appearance-none"
              value={beliefSystem}
              onChange={(e) => setBeliefSystem(e.target.value as BeliefSystem)}
            >
              {Object.values(BeliefSystem).map((sys) => (
                <option key={sys} value={sys} className="bg-slate-900">{sys}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition duration-300 transform hover:-translate-y-1 active:scale-95"
          >
            Start Your Journey
          </button>
        </form>

        <p className="text-xs text-center text-slate-400 opacity-60 leading-relaxed">
          Your personal data remains strictly local. <br/> SoulSync is built for your privacy.
        </p>
      </div>
    </div>
  );
};

export default Register;
