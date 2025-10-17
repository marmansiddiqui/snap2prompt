import React, { useState, useEffect } from 'react';

interface PromptDisplayProps {
  prompt: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = React.memo(() => (
  <div className="flex flex-col items-center justify-center space-y-2 animate-fade-in" aria-label="Loading prompt">
     <svg className="animate-spin h-8 w-8 text-purple-500 dark:text-purple-400 transition-colors duration-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span className="text-gray-600 dark:text-gray-400 transition-colors duration-500">Generating prompt...</span>
  </div>
));

export const PromptDisplay: React.FC<PromptDisplayProps> = React.memo(({ prompt, isLoading, error }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const hasContent = !!prompt && !isLoading && !error;

  useEffect(() => {
    if (isLoading || error || !prompt) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    
    setDisplayedText('');
    setIsTyping(true);
    let animationFrameId: number;
    let startTime: number;

    const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsedTime = timestamp - startTime;
        
        const charsToShow = Math.floor(elapsedTime / 20); // 20ms per char -> 50 chars/sec
        const currentText = prompt.substring(0, charsToShow);

        setDisplayedText(currentText);

        if (currentText.length < prompt.length) {
            animationFrameId = requestAnimationFrame(animate);
        } else {
            setDisplayedText(prompt); // Ensure full prompt is displayed
            setIsTyping(false);
        }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      setIsTyping(false);
    };
  }, [prompt, isLoading, error]);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return (
        <div role="alert" className="text-center text-red-500 dark:text-red-400 animate-fade-in transition-colors duration-500">
          <p className="font-semibold">An Error Occurred</p>
          <p className="text-sm">{error}</p>
        </div>
      );
    }
    if (prompt) {
      return (
        <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap transition-colors duration-500 animate-fade-in">
          {displayedText}
          {isTyping && <span className="blinking-cursor"></span>}
        </p>
      );
    }
    return <p className="text-yellow-700 dark:text-yellow-600 transition-colors duration-500">Your generated prompt will appear here...</p>;
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className={`flex-grow glass-card rounded-lg p-4 overflow-y-auto custom-scrollbar relative`}>
        <div className="prompt-glow"></div>
        <div 
          className={`relative z-10 min-h-[150px] h-full ${
            hasContent ? '' : 'flex justify-center items-center'
          }`}
        >
          {renderContent()}
        </div>
      </div>
    </div>
  );
});