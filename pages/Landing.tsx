import React from 'react';
import { Mic, Feather, Play, Zap, CheckCircle } from 'lucide-react';
import { GlassCard, GlassButton } from '../components/ui/Glass';
import { TESTIMONIALS } from '../constants';

interface LandingProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const Landing: React.FC<LandingProps> = ({ onLoginClick, onSignupClick }) => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="w-full px-6 py-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Mic className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            SpeakCoaching AI
          </span>
        </div>
        <div className="flex gap-4">
          <button onClick={onLoginClick} className="px-4 py-2 text-gray-300 hover:text-white transition-colors">
            Login
          </button>
          <GlassButton onClick={onSignupClick} className="!py-2 !px-6">
            Get Started
          </GlassButton>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-gray-300">AI-Powered Version 2.0 Live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl tracking-tight drop-shadow-2xl">
          Master the Art of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            Confident Speaking
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
          Unlock your potential with AI-driven speech coaching, instant script generation, 
          and professional presentation tools tailored just for you.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <GlassButton onClick={onSignupClick} className="text-lg px-8 py-4 shadow-cyan-500/40 hover:shadow-cyan-500/60">
            Start Your Journey
          </GlassButton>
          <GlassButton variant="secondary" onClick={onLoginClick} className="text-lg px-8 py-4">
            <Play className="w-5 h-5 fill-current" /> See How It Works
          </GlassButton>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-4">
          <GlassCard className="p-8" hoverEffect>
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 text-purple-400">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">AI Speech Coaching</h3>
            <p className="text-gray-400">Real-time feedback on tone, pace, and clarity to help you sound like a pro.</p>
          </GlassCard>

          <GlassCard className="p-8" hoverEffect>
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6 text-cyan-400">
              <Feather className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Content & Scripts</h3>
            <p className="text-gray-400">Generate speeches, landing pages, and presentation scripts in seconds.</p>
          </GlassCard>

          <GlassCard className="p-8" hoverEffect>
            <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-6 text-pink-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Practice Studio</h3>
            <p className="text-gray-400">Safe environment to practice with AI-generated prompts and scenarios.</p>
          </GlassCard>
        </div>
      </main>

      {/* Testimonials */}
      <section className="py-20 bg-black/20 w-full flex justify-center">
        <div className="max-w-6xl w-full px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Trusted by Voices Worldwide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <GlassCard key={i} className="p-6">
                <p className="text-gray-300 italic mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900" />
                  <div>
                    <h4 className="text-white font-semibold text-sm">{t.name}</h4>
                    <span className="text-xs text-cyan-500">{t.role}</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-white/5 bg-black/40 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} SpeakCoaching AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;