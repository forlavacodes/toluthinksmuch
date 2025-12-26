
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AppMode } from './types';
import { geminiService } from './services/geminiService';
import Toolbar from './components/Toolbar';

const App: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [mode, setMode] = useState<AppMode>(AppMode.WRITING);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [zenQuote, setZenQuote] = useState<string>("Silence is a source of great strength.");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus on mount
  useEffect(() => {
    textAreaRef.current?.focus();
    
    // Initial Zen Quote
    const fetchZen = async () => {
      const quote = await geminiService.getZenMantra();
      setZenQuote(quote);
    };
    fetchZen();
  }, []);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    // Hide suggestion when user keeps typing
    if (suggestion) setSuggestion(null);
  };

  const triggerSpark = async () => {
    if (!content.trim()) return;
    setIsGenerating(true);
    setSuggestion(null);
    try {
      const response = await geminiService.generateExpansion(content);
      setSuggestion(response);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const applySuggestion = () => {
    if (suggestion) {
      setContent(prev => `${prev}\n\n${suggestion}`);
      setSuggestion(null);
    }
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-1000 ${
      mode === AppMode.ZEN ? 'bg-[#fdfcfb]' : 'bg-neutral-50'
    }`}>
      {/* Header / Info */}
      <header className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center pointer-events-none select-none z-10">
        <div className="flex flex-col">
          <h1 className="serif text-2xl font-bold tracking-tight text-neutral-800">ZenCanvas</h1>
          <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Focus Environment</p>
        </div>
        <div className="flex items-center space-x-6 text-neutral-400">
          <div className="text-[11px] font-medium uppercase tracking-widest">
            {content.split(/\s+/).filter(Boolean).length} Words
          </div>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="relative pt-32 pb-48 px-8 max-w-3xl mx-auto h-screen flex flex-col">
        {mode === AppMode.ZEN ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-12 animate-in fade-in duration-1000">
            <div className="serif italic text-3xl md:text-5xl text-neutral-800/80 leading-relaxed px-4">
              "{zenQuote}"
            </div>
            <button 
              onClick={async () => {
                const quote = await geminiService.getZenMantra();
                setZenQuote(quote);
              }}
              className="text-neutral-400 hover:text-neutral-600 transition-colors text-xs tracking-tighter uppercase"
            >
              Refresh Mind
            </button>
          </div>
        ) : (
          <div className="flex-1 relative animate-in fade-in slide-in-from-bottom-4 duration-700">
            <textarea
              ref={textAreaRef}
              value={content}
              onChange={handleTextChange}
              placeholder="Begin your journey here..."
              className="w-full h-full bg-transparent border-none outline-none resize-none serif text-xl md:text-2xl text-neutral-800 placeholder:text-neutral-300 leading-relaxed overflow-y-auto"
              spellCheck={false}
            />

            {/* AI Suggestion Overlay */}
            {suggestion && (
              <div className="mt-8 p-6 bg-white border border-purple-100 rounded-2xl shadow-sm animate-in zoom-in-95 duration-300 max-w-md">
                <div className="flex items-center text-purple-600 text-[10px] font-bold uppercase tracking-widest mb-3">
                  <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                  AI Suggestion
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed mb-4 italic">
                  "{suggestion}"
                </p>
                <div className="flex space-x-3">
                  <button 
                    onClick={applySuggestion}
                    className="bg-purple-600 text-white text-[11px] font-bold px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors uppercase tracking-widest"
                  >
                    Integrate
                  </button>
                  <button 
                    onClick={() => setSuggestion(null)}
                    className="text-neutral-400 hover:text-neutral-600 text-[11px] font-bold px-4 py-2 uppercase tracking-widest"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Toolbar */}
      <Toolbar 
        currentMode={mode} 
        onModeChange={setMode} 
        onAiAction={triggerSpark}
        isGenerating={isGenerating}
      />

      {/* Background Subtle Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-neutral-200 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-neutral-100 rounded-full blur-[150px]"></div>
      </div>
    </div>
  );
};

export default App;
