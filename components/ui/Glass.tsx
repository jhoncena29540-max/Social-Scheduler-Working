import React from 'react';

interface GlassProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassProps & { onClick?: () => void }> = ({ children, className = "", hoverEffect = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`
      relative overflow-hidden
      bg-white/5 backdrop-blur-xl 
      border border-white/10 rounded-2xl 
      shadow-xl shadow-black/20
      ${hoverEffect ? 'transition-all duration-300 hover:bg-white/10 hover:border-cyan-500/30 hover:shadow-cyan-500/20 cursor-pointer group' : ''}
      ${className}
    `}
  >
    {hoverEffect && (
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    )}
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

export const GlassButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }> = ({ children, className = "", variant = 'primary', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30",
    secondary: "bg-white/5 hover:bg-white/10 border border-white/20 text-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const GlassInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    className={`
      w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 
      text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all
      ${props.className || ''}
    `}
    {...props}
  />
);

export const GlassTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea 
    className={`
      w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 
      text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all
      ${props.className || ''}
    `}
    {...props}
  />
);