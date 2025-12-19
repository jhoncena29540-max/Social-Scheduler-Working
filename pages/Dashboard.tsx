import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { DashboardView, UserProfile } from '../types';
import { LayoutDashboard, Mic, PenTool, History as HistoryIcon, Settings, LogOut, User as UserIcon, Globe, X } from 'lucide-react';
import { GlassCard } from '../components/ui/Glass';
import Studio from './dashboard/Studio';
import Coaching from './dashboard/Coaching';
import History from './dashboard/History';
import ProfileSettings from './dashboard/ProfileSettings';

interface DashboardProps {
  user: any; // Supabase user object
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [currentView, setCurrentView] = useState<DashboardView>(DashboardView.STUDIO);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showExternal, setShowExternal] = useState(false);

  useEffect(() => {
    // Fetch user profile info
    const fetchProfile = async () => {
        setProfile({
            id: user.id,
            email: user.email,
            name: user.user_metadata?.full_name || 'User',
            created_at: user.created_at
        });
    };
    fetchProfile();
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const navItems = [
    { id: DashboardView.STUDIO, label: 'Content Studio', icon: <PenTool className="w-5 h-5" /> },
    { id: DashboardView.COACHING, label: 'Speech Coach', icon: <Mic className="w-5 h-5" /> },
    { id: DashboardView.HISTORY, label: 'History', icon: <HistoryIcon className="w-5 h-5" /> },
    { id: DashboardView.SETTINGS, label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (currentView) {
      case DashboardView.STUDIO:
        return <Studio user={user} />;
      case DashboardView.COACHING:
        return <Coaching user={user} />;
      case DashboardView.HISTORY:
        return <History user={user} />;
      case DashboardView.SETTINGS:
        return <ProfileSettings user={user} profile={profile} />;
      default:
        return <Studio user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row text-white overflow-hidden">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-slate-900/50 backdrop-blur-xl border-r border-white/5 flex flex-col h-auto md:h-screen z-20 shadow-2xl">
            <div className="p-6 border-b border-white/5 flex items-center gap-2">
                 <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                    <Mic className="text-white w-4 h-4" />
                </div>
                <h1 className="font-bold text-lg tracking-tight">SpeakCoaching</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentView(item.id as DashboardView)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                            currentView === item.id 
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                    >
                        {item.icon}
                        <span className="font-medium text-sm">{item.label}</span>
                    </button>
                ))}
                
                {/* Other App Toggle Option */}
                <div className="pt-4 mt-4 border-t border-white/5">
                  <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Integrations</p>
                  <button
                      onClick={() => setShowExternal(!showExternal)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                          showExternal 
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-lg shadow-purple-500/5' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`}
                  >
                      <Globe className="w-5 h-5" />
                      <span className="font-medium text-sm">Other App</span>
                  </button>
                </div>
            </nav>

            <div className="p-4 border-t border-white/5">
                 <div className="flex items-center gap-3 px-4 py-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-xs font-bold">
                        {profile?.name?.charAt(0) || <UserIcon className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium truncate">{profile?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{profile?.email}</p>
                    </div>
                 </div>
                <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-sm"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>

        {/* Main Area Wrapper */}
        <div className="flex-1 flex flex-col md:flex-row h-screen overflow-hidden">
            {/* Background Blobs */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px]" />
            </div>

            {/* Standard Dashboard Content */}
            <main className={`${showExternal ? 'w-full md:w-1/2' : 'w-full'} transition-all duration-500 ease-in-out relative h-full overflow-y-auto bg-gradient-to-br from-slate-950 to-slate-900 z-10 custom-scrollbar border-r border-white/5`}>
                <div className="p-6 md:p-10 max-w-7xl mx-auto">
                    <header className="mb-8 flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">
                                {navItems.find(i => i.id === currentView)?.label}
                            </h2>
                            <p className="text-gray-400 text-sm">Welcome back, ready to excel?</p>
                        </div>
                    </header>
                    
                    <div className="animate-fade-in">
                        {renderContent()}
                    </div>
                </div>
            </main>

            {/* Other App Right Panel (Iframe) */}
            {showExternal && (
                <div className="w-full md:w-1/2 h-full relative z-10 animate-fade-in bg-slate-950/50 backdrop-blur-sm border-l border-white/10 flex flex-col">
                    <div className="flex items-center justify-between p-4 bg-slate-900/80 border-b border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-purple-500/20 rounded-lg text-purple-400">
                                <Globe className="w-4 h-4" />
                            </div>
                            <span className="font-semibold text-sm text-white">SpeakCoach External Tool</span>
                        </div>
                        <button 
                            onClick={() => setShowExternal(false)}
                            className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="flex-1 relative">
                        {/* Loading State for Iframe */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950 pointer-events-none z-0">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-8 h-8 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
                                <span className="text-xs text-gray-500 font-medium tracking-widest uppercase">Connecting...</span>
                            </div>
                        </div>
                        <iframe 
                            src="https://app.speakcoachai.xyz/" 
                            className="w-full h-full border-none relative z-10"
                            title="SpeakCoach AI External App"
                            allow="camera; microphone; geolocation"
                        />
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};

export default Dashboard;