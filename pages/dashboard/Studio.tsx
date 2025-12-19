import React, { useState } from 'react';
import { generateContent } from '../../services/geminiService';
import { supabase } from '../../lib/supabase';
import { GlassCard, GlassInput, GlassButton, GlassTextArea } from '../../components/ui/Glass';
import { FileText, Copy, Check, Sparkles } from 'lucide-react';

interface StudioProps {
  user: any;
}

const Studio: React.FC<StudioProps> = ({ user }) => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<'script' | 'landing_page' | 'presentation'>('script');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    setResult('');
    
    try {
      const text = await generateContent(topic, contentType);
      setResult(text);
      
      // Save to history
      await supabase.from('ai_requests').insert({
        user_id: user.id,
        prompt: `Generate ${contentType}: ${topic}`,
        response: text,
        category: 'content',
        created_at: new Date().toISOString()
      });

    } catch (error) {
      console.error(error);
      setResult('Failed to generate content. Please ensure your API key is configured correctly.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Section */}
      <GlassCard className="p-6 h-fit">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
             <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">Create New Content</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">What would you like to create?</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'script', label: 'Speech Script' },
                { id: 'landing_page', label: 'Landing Page' },
                { id: 'presentation', label: 'Presentation' }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setContentType(type.id as any)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    contentType === type.id 
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Topic or Keywords</label>
            <GlassInput 
              placeholder="e.g., The Future of AI in Education"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <GlassButton 
            onClick={handleGenerate} 
            disabled={loading || !topic}
            className={`w-full ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Thinking...
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Generate Content
              </>
            )}
          </GlassButton>
        </div>
      </GlassCard>

      {/* Output Section */}
      <GlassCard className={`p-6 flex flex-col min-h-[500px] ${!result && !loading ? 'items-center justify-center opacity-70' : ''}`}>
        {!result && !loading ? (
          <div className="text-center text-gray-500">
            <FileText className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Your AI-generated content will appear here.</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
              <h4 className="font-semibold text-gray-300">Generated Result</h4>
              {result && (
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
            
            {loading ? (
               <div className="flex-1 space-y-4 animate-pulse">
                 <div className="h-4 bg-white/5 rounded w-3/4" />
                 <div className="h-4 bg-white/5 rounded w-1/2" />
                 <div className="h-4 bg-white/5 rounded w-5/6" />
                 <div className="h-32 bg-white/5 rounded w-full" />
               </div>
            ) : (
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <p className="whitespace-pre-wrap text-gray-300 leading-relaxed font-light text-sm md:text-base">
                  {result}
                </p>
              </div>
            )}
          </>
        )}
      </GlassCard>
    </div>
  );
};

export default Studio;