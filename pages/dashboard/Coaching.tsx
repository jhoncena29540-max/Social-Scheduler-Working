import React, { useState } from 'react';
import { generateCoachingAdvice } from '../../services/geminiService';
import { supabase } from '../../lib/supabase';
import { GlassCard, GlassTextArea, GlassButton } from '../../components/ui/Glass';
import { Mic, MessageSquare, Target } from 'lucide-react';

interface CoachingProps {
  user: any;
}

const Coaching: React.FC<CoachingProps> = ({ user }) => {
  const [mode, setMode] = useState<'feedback' | 'practice'>('feedback');
  const [input, setInput] = useState('');
  const [goal, setGoal] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!goal) return;
    setLoading(true);
    setAdvice('');

    try {
      const config = mode === 'feedback' 
        ? { text: input, goal } 
        : { goal };

      const result = await generateCoachingAdvice(config);
      setAdvice(result);

      // Save to DB
      await supabase.from('ai_requests').insert({
        user_id: user.id,
        prompt: mode === 'feedback' ? `Feedback on: ${goal}` : `Practice prompts for: ${goal}`,
        response: result,
        category: 'coaching',
        created_at: new Date().toISOString()
      });

    } catch (error) {
      console.error(error);
      setAdvice('Unable to reach the coach right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-2 gap-4 mb-8">
        <GlassCard 
          onClick={() => setMode('feedback')}
          className={`p-6 cursor-pointer text-center transition-all ${mode === 'feedback' ? 'border-purple-500/50 bg-purple-500/10' : 'opacity-60 hover:opacity-100'}`}
        >
          <MessageSquare className="w-8 h-8 mx-auto mb-2 text-purple-400" />
          <h3 className="font-bold text-white">Get Feedback</h3>
          <p className="text-xs text-gray-400 mt-1">Paste your speech text for tone analysis.</p>
        </GlassCard>

        <GlassCard 
          onClick={() => setMode('practice')}
          className={`p-6 cursor-pointer text-center transition-all ${mode === 'practice' ? 'border-cyan-500/50 bg-cyan-500/10' : 'opacity-60 hover:opacity-100'}`}
        >
          <Mic className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
          <h3 className="font-bold text-white">Practice Studio</h3>
          <p className="text-xs text-gray-400 mt-1">Get impromptu prompts based on a topic.</p>
        </GlassCard>
      </div>

      <GlassCard className="p-8">
        <div className="space-y-6">
           <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              {mode === 'feedback' ? 'What is your goal with this speech?' : 'What topic do you want to master?'}
            </label>
            <div className="relative">
              <Target className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
              <input 
                className="w-full bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:border-purple-500/50 focus:outline-none transition-colors"
                placeholder={mode === 'feedback' ? "e.g., Persuade investors" : "e.g., Crisis Management"}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
            </div>
          </div>

          {mode === 'feedback' && (
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Paste your speech draft</label>
              <GlassTextArea 
                rows={6}
                placeholder="Ladies and gentlemen, today I want to talk about..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
          )}

          <div className="flex justify-end">
            <GlassButton onClick={handleSubmit} disabled={loading || !goal} className="w-full sm:w-auto">
              {loading ? 'Consulting AI Coach...' : (mode === 'feedback' ? 'Analyze Tone' : 'Generate Prompts')}
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      {advice && (
        <GlassCard className="p-8 border-t-4 border-t-purple-500 animate-fade-in-up">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-2xl">💡</span> Coach's Feedback
          </h3>
          <div className="prose prose-invert max-w-none">
            <p className="whitespace-pre-wrap text-gray-300 leading-relaxed">
              {advice}
            </p>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default Coaching;