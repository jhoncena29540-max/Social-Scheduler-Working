import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { AppView } from './types';

function App() {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [session, setSession] = useState<any>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) setView(AppView.DASHBOARD);
      setLoading(false);
    });

    // Listen for changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setView(AppView.DASHBOARD);
      } else {
        setView(AppView.LANDING);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="antialiased text-slate-200">
      {session ? (
        <Dashboard user={session.user} />
      ) : view === AppView.AUTH ? (
        <Auth 
          mode={authMode} 
          onSwitchMode={setAuthMode} 
          onBack={() => setView(AppView.LANDING)}
        />
      ) : (
        <Landing 
          onLoginClick={() => { setAuthMode('login'); setView(AppView.AUTH); }}
          onSignupClick={() => { setAuthMode('signup'); setView(AppView.AUTH); }}
        />
      )}
    </div>
  );
}

export default App;