
import React from 'react';
import { ReminderSettings, UserGoals } from '../types';
import { VOICE_NAMES } from '../constants';

interface SettingsViewProps {
  settings: ReminderSettings;
  onUpdateSettings: (settings: ReminderSettings) => void;
  userGoals: UserGoals;
  onUpdateGoals: (goals: UserGoals) => void;
  preferredVoice: string;
  onUpdateVoice: (voice: string) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ 
  settings, 
  onUpdateSettings, 
  userGoals, 
  onUpdateGoals,
  preferredVoice,
  onUpdateVoice
}) => {
  const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const enabled = e.target.checked;
    
    if (enabled && Notification.permission !== 'granted') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Permission for notifications was denied. Please enable them in your browser settings.');
        return;
      }
    }
    
    onUpdateSettings({ ...settings, enabled });
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateSettings({ ...settings, time: e.target.value });
  };

  const handleGoalChange = (type: 'mood' | 'energy', value: number) => {
    onUpdateGoals({ ...userGoals, [type]: value });
  };

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-8">
      {/* Wellness Goals Section */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 space-y-8">
        <div className="flex items-center space-x-4 mb-2">
          <div className="w-12 h-12 bg-amber-600/20 text-amber-400 rounded-2xl flex items-center justify-center border border-amber-500/20">
            <i className="fas fa-bullseye text-xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Wellness Goals</h2>
            <p className="text-slate-400 text-sm">Target levels you're striving for.</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-300">Target Mood Score</label>
              <span className="text-lg font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg">{userGoals.mood}/10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={userGoals.mood}
              onChange={(e) => handleGoalChange('mood', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-300">Target Energy Level</label>
              <span className="text-lg font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg">{userGoals.energy}/10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={userGoals.energy}
              onChange={(e) => handleGoalChange('energy', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Voice Preferences Section */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 space-y-8">
        <div className="flex items-center space-x-4 mb-2">
          <div className="w-12 h-12 bg-purple-600/20 text-purple-400 rounded-2xl flex items-center justify-center border border-purple-500/20">
            <i className="fas fa-microphone-alt text-xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Voice Selection</h2>
            <p className="text-slate-400 text-sm">Choose how SoulSync AI speaks to you.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.values(VOICE_NAMES).map((voice) => (
            <button
              key={voice}
              onClick={() => onUpdateVoice(voice)}
              className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${
                preferredVoice === voice 
                  ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20' 
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {voice}
            </button>
          ))}
        </div>
      </div>

      {/* Reminders Section */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 space-y-8">
        <div className="flex items-center space-x-4 mb-2">
          <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/20">
            <i className="fas fa-bell text-xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Reminders</h2>
            <p className="text-slate-400 text-sm">Stay consistent with your mental wellness journey.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
            <div>
              <p className="font-semibold text-slate-100">Daily Notifications</p>
              <p className="text-xs text-slate-500">Get a friendly nudge to log your mood.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.enabled}
                onChange={handleToggle}
              />
              <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className={`space-y-3 transition-opacity duration-300 ${settings.enabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
            <label className="block text-sm font-medium text-slate-300 ml-1">Preferred Reminder Time</label>
            <div className="relative">
              <input
                type="time"
                value={settings.time}
                onChange={handleTimeChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition appearance-none"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <i className="fas fa-clock"></i>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 italic mt-2">
              Note: Browser notifications require the SoulSync tab to be open or running in the background.
            </p>
          </div>
        </div>

        <div className="p-6 bg-blue-900/10 rounded-2xl border border-blue-900/20 mt-8">
          <h4 className="font-bold text-blue-300 mb-2 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            Consistency is Key
          </h4>
          <p className="text-sm text-blue-400 opacity-70">
            Regular logging helps the AI identify subtle patterns in your emotional state that might otherwise go unnoticed. Most users find evening reflections most helpful.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
