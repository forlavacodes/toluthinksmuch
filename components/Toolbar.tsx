
import React from 'react';
import { AppMode } from '../types';

interface ToolbarProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onAiAction: () => void;
  isGenerating: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ currentMode, onModeChange, onAiAction, isGenerating }) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-white/70 backdrop-blur-md border border-neutral-200/50 p-1.5 rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl z-50">
      <button
        onClick={() => onModeChange(AppMode.WRITING)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          currentMode === AppMode.WRITING ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
        }`}
      >
        <i className="fa-solid fa-pen-nib mr-2"></i>
        Writing
      </button>
      
      <button
        onClick={() => onModeChange(AppMode.ZEN)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          currentMode === AppMode.ZEN ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
        }`}
      >
        <i className="fa-solid fa-cloud mr-2"></i>
        Zen
      </button>

      <div className="w-[1px] h-6 bg-neutral-200 mx-1"></div>

      <button
        onClick={onAiAction}
        disabled={isGenerating}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center ${
          isGenerating ? 'opacity-50 cursor-not-allowed' : 'text-purple-600 hover:bg-purple-50'
        }`}
      >
        {isGenerating ? (
          <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
        ) : (
          <i className="fa-solid fa-sparkles mr-2"></i>
        )}
        Spark
      </button>
    </div>
  );
};

export default Toolbar;
