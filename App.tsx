
import React, { useState, useEffect } from 'react';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MoodLogger from './components/MoodLogger';
import GuidanceView from './components/GuidanceView';
import InsightsView from './components/InsightsView';
import SettingsView from './components/SettingsView';
import { UserProfile, MoodLog, ReminderSettings, UserGoals } from './types';
import { INITIAL_MOOD_LOGS, APP_NAME, PRIMARY_BACKGROUND } from './constants';

type Tab = 'dashboard' | 'log' | 'guidance' | 'insights' | 'settings';

/**
 * App Component - Implements MoodScale with full-screen background image.
 */
const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [logs, setLogs] = useState<MoodLog[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>({
    enabled: false,
    time: '20:00',
    lastNotifiedDate: null
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('soulSync_user');
    const savedLogs = localStorage.getItem('soulSync_logs');
    const savedReminders = localStorage.getItem('soulSync_reminders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    } else {
      setLogs(INITIAL_MOOD_LOGS);
    }

    if (savedReminders) {
      setReminderSettings(JSON.parse(savedReminders));
    }
  }, []);

  // Notification logic
  useEffect(() => {
    const checkNotification = () => {
      if (!reminderSettings.enabled) return;
      const now = new Date();
      const todayStr = now.toDateString();
      if (reminderSettings.lastNotifiedDate === todayStr) return;
      const [targetH, targetM] = reminderSettings.time.split(':').map(Number);
      if (now.getHours() === targetH && now.getMinutes() === targetM) {
        if (Notification.permission === 'granted') {
          new Notification('SoulSync Reflection', {
            body: `Hi ${user?.name}, it's time for your check-in.`,
            icon: 'https://cdn-icons-png.flaticon.com/512/3233/3233515.png'
          });
          const updated = { ...reminderSettings, lastNotifiedDate: todayStr };
          setReminderSettings(updated);
          localStorage.setItem('soulSync_reminders', JSON.stringify(updated));
        }
      }
    };
    const interval = setInterval(checkNotification, 30000); 
    return () => clearInterval(interval);
  }, [reminderSettings, user]);

  const handleRegister = (profile: UserProfile) => {
    const profileWithDefaults = { 
      ...profile, 
      goals: profile.goals || { mood: 8, energy: 7 },
      preferredVoice: 'Kore' 
    };
    setUser(profileWithDefaults);
    localStorage.setItem('soulSync_user', JSON.stringify(profileWithDefaults));
  };

  const handleUpdateUser = (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('soulSync_user', JSON.stringify(updatedUser));
  };

  const handleUpdateGoals = (goals: UserGoals) => {
    handleUpdateUser({ goals });
  };

  const handleAddLog = (log: MoodLog) => {
    const newLogs = [...logs, log];
    setLogs(newLogs);
    localStorage.setItem('soulSync_logs', JSON.stringify(newLogs));
    setActiveTab('dashboard');
  };

  const handleUpdateReminders = (settings: ReminderSettings) => {
    setReminderSettings(settings);
    localStorage.setItem('soulSync_reminders', JSON.stringify(settings));
  };

  const handleLogout = () => {
    localStorage.removeItem('soulSync_user');
    localStorage.removeItem('soulSync_reminders');
    setUser(null);
  };

  const renderContent = () => {
    if (!user) return null;
    const voice = user.preferredVoice || 'Kore';
    
    switch (activeTab) {
      case 'dashboard': return <Dashboard logs={logs} user={user} />;
      case 'log': return <MoodLogger onLog={handleAddLog} />;
      case 'guidance': return <GuidanceView beliefSystem={user.beliefSystem} preferredVoice={voice} />;
      case 'insights': return <InsightsView logs={logs} beliefSystem={user.beliefSystem} preferredVoice={voice} />;
      case 'settings': return (
        <SettingsView 
          settings={reminderSettings} 
          onUpdateSettings={handleUpdateReminders} 
          userGoals={user.goals || { mood: 8, energy: 7 }}
          onUpdateGoals={handleUpdateGoals}
          preferredVoice={voice}
          onUpdateVoice={(v) => handleUpdateUser({ preferredVoice: v })}
        />
      );
      default: return <Dashboard logs={logs} user={user} />;
    }
  };

  const NavItem = ({ tab, icon, label }: { tab: Tab, icon: string, label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex flex-col items-center justify-center py-2 px-1 transition-all flex-1 md:flex-none md:flex-row md:space-x-3 md:px-6 md:py-3 md:rounded-xl ${
        activeTab === tab 
          ? 'text-emerald-400 bg-emerald-500/10' 
          : 'text-slate-300 hover:text-white md:hover:bg-white/5'
      }`}
    >
      <i className={`fas ${icon} text-lg md:text-xl`}></i>
      <span className="text-[10px] md:text-sm font-semibold mt-1 md:mt-0">{label}</span>
    </button>
  );

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row text-slate-100 overflow-x-hidden">
      <div 
        className="fixed inset-0 z-[-3] bg-cover bg-center bg-no-repeat transition-opacity duration-1000 animate-fade-in"
        style={{ backgroundImage: `url(${PRIMARY_BACKGROUND})` }}
      />
      <div className="fixed inset-0 z-[-2] bg-black/50 pointer-events-none" />
      <div className="fixed inset-0 z-[-1] bg-gradient-to-br from-emerald-900/30 via-transparent to-teal-900/40 pointer-events-none" />

      {!user ? (
        <div className="relative z-10 w-full">
          <Register onRegister={handleRegister} />
        </div>
      ) : (
        <>
          <aside className="hidden md:flex w-72 bg-slate-900/40 backdrop-blur-3xl border-r border-white/5 flex-col p-6 sticky top-0 h-screen z-10">
            <div className="flex items-center space-x-3 mb-10 px-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <i className="fas fa-leaf"></i>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">{APP_NAME}</span>
            </div>

            <nav className="space-y-2 flex-1">
              <NavItem tab="dashboard" icon="fa-th-large" label="Overview" />
              <NavItem tab="log" icon="fa-plus-circle" label="Check-in" />
              <NavItem tab="guidance" icon="fa-compass" label="Guidance" />
              <NavItem tab="insights" icon="fa-brain" label="AI Insights" />
              <NavItem tab="settings" icon="fa-cog" label="Settings" />
            </nav>

            <div className="mt-auto border-t border-white/5 pt-6">
              <div className="flex items-center space-x-3 px-2 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-slate-300 font-bold border border-white/10">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold truncate text-white">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.beliefSystem}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full text-left px-2 py-2 text-sm text-red-400 hover:text-red-300 transition flex items-center space-x-2"
              >
                <i className="fas fa-sign-out-alt"></i>
                <span>Log out</span>
              </button>
            </div>
          </aside>

          <main className="flex-1 p-4 md:p-10 pb-24 md:pb-10 overflow-y-auto relative z-10">
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-2xl font-bold text-white drop-shadow-xl">
                  {activeTab === 'settings' ? 'Preferences' : `Welcome back, ${user.name}`}
                </h1>
                <p className="text-slate-200 text-sm font-medium opacity-90 drop-shadow-md">
                  {activeTab === 'settings' ? 'Configure your experience.' : `Today is ${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}`}
                </p>
              </div>
              <div className="flex space-x-2">
                 <button 
                   onClick={() => setActiveTab('settings')}
                   className={`w-10 h-10 rounded-full border flex items-center justify-center transition shadow-lg backdrop-blur-xl ${activeTab === 'settings' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-white/10 border-white/20 text-slate-200 hover:bg-white/20'}`}
                 >
                    <i className="fas fa-cog"></i>
                 </button>
              </div>
            </header>

            <div className="max-w-5xl mx-auto">
              {renderContent()}
            </div>
          </main>

          <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/60 backdrop-blur-3xl border-t border-white/5 flex justify-around items-center px-2 py-2 z-50">
            <NavItem tab="dashboard" icon="fa-th-large" label="Home" />
            <NavItem tab="log" icon="fa-plus-circle" label="Log" />
            <NavItem tab="guidance" icon="fa-compass" label="Inspo" />
            <NavItem tab="insights" icon="fa-brain" label="AI" />
            <NavItem tab="settings" icon="fa-cog" label="Set" />
          </nav>
        </>
      )}
    </div>
  );
};

export default App;
