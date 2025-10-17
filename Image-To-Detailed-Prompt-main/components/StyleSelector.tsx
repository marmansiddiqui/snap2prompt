import React from 'react';
import { PromptStyle } from '../types';
import { PROMPT_STYLES_CONFIG } from '../constants';

interface StyleSelectorProps {
  selectedStyle: PromptStyle;
  onStyleChange: (style: PromptStyle) => void;
  disabled: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = React.memo(({ selectedStyle, onStyleChange, disabled }) => {
  return (
    <div className="w-full animate-fade-in" style={{ animationDelay: '100ms' }}>
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200 text-center md:text-left transition-colors duration-500">Choose a Style</h2>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(PROMPT_STYLES_CONFIG).map(([key, config]) => {
          const style = key as PromptStyle;
          const isSelected = selectedStyle === style;
          
          return (
            <button
              key={style}
              onClick={() => onStyleChange(style)}
              disabled={disabled}
              className={`p-3 text-left rounded-lg transition-[border-color,box-shadow,transform] duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 glass-card ${
                isSelected 
                  ? 'border-2 border-purple-500 shadow-lg shadow-purple-500/20' 
                  : 'border border-transparent hover:border-purple-500/50'
              }`}
              aria-pressed={isSelected}
            >
              <p className="font-semibold text-sm text-gray-800 dark:text-gray-100 transition-colors duration-500">{config.label}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 transition-colors duration-500">{config.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
});