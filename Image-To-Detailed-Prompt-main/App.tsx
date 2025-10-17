import React, { useState, useEffect, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { PromptDisplay } from './components/PromptDisplay';
import { StyleSelector } from './components/StyleSelector';
import { HowToUse } from './components/HowToUse';
import { Faq } from './components/Faq';
import { generatePromptFromImage, fileToBase64 } from './services/geminiService';
import { PromptStyle } from './types';
import { PROMPT_STYLES_CONFIG } from './constants';

type Theme = 'light' | 'dark';
type Page = 'main' | 'howToUse' | 'faq';

const LogoIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 text-purple-600 dark:text-purple-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
));

const SunIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM5.166 17.834a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 001.061-1.06l-1.59-1.591zM5.25 12a.75.75 0 01-.75-.75H3a.75.75 0 010-1.5h2.25a.75.75 0 01.75.75zM6.166 5.106a.75.75 0 001.06 1.06l1.591-1.59a.75.75 0 00-1.06-1.061L6.166 5.106z" />
    </svg>
));

const MoonIcon: React.FC = React.memo(() => (
     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.981A10.503 10.503 0 0118 19.5a10.5 10.5 0 01-10.5-10.5c0-1.25.22-2.454.622-3.572a.75.75 0 01.819-.162z" clipRule="evenodd" />
    </svg>
));

const ClipboardIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
    </svg>
));

const CheckIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
));

const DownloadIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
));

const ThemeToggle: React.FC<{ theme: Theme; onToggle: () => void }> = React.memo(({ theme, onToggle }) => (
    <button
        onClick={onToggle}
        className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-500/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
));

const NavButton: React.FC<{active: boolean; onClick: () => void; children: React.ReactNode}> = ({active, onClick, children}) => {
    const baseClasses = "text-sm font-medium transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500/50 rounded px-1";
    const activeClasses = "text-purple-600 dark:text-purple-400";
    const inactiveClasses = "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200";
    return (
        <button onClick={onClick} className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}>
            {children}
        </button>
    )
}

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<PromptStyle>(PromptStyle.ARTISTIC);
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isProcessingImage, setIsProcessingImage] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [currentPage, setCurrentPage] = useState<Page>('main');
  
  useEffect(() => {
     const savedTheme = localStorage.getItem('theme') as Theme | null;
     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
     const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
     setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);
  
  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  }, []);

  const handleImageSelected = useCallback(async (file: File) => {
    setIsProcessingImage(true);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl(null);
    }
    setImageFile(file);
    setGeneratedPrompt(null);
    setError(null);

    // Small delay for the loader to appear consistently
    await new Promise(r => setTimeout(r, 50)); 

    setImagePreviewUrl(URL.createObjectURL(file));
    setIsProcessingImage(false);
  }, [imagePreviewUrl]);

  const handleClearImage = useCallback(() => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      setImageFile(null);
      setImagePreviewUrl(null);
      setGeneratedPrompt(null);
      setError(null);
  }, [imagePreviewUrl]);

  const handleGenerateClick = async () => {
    if (!imageFile) {
      setError("Please select an image first.");
      return;
    }

    setIsLoading(true);
    setGeneratedPrompt(null);
    setError(null);

    try {
      const base64Data = await fileToBase64(imageFile);
      const systemPrompt = PROMPT_STYLES_CONFIG[selectedStyle].systemPrompt;
      const prompt = await generatePromptFromImage(base64Data, imageFile.type, systemPrompt);
      setGeneratedPrompt(prompt);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopyClick = useCallback(() => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      setError("Failed to copy prompt to clipboard.");
    });
  }, [generatedPrompt]);

  const handleDownloadClick = useCallback(() => {
    if (!generatedPrompt) return;
    const blob = new Blob([generatedPrompt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-prompt.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [generatedPrompt]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center font-sans">
      <header className="sticky top-0 z-30 w-full p-4 sm:px-6 border-b border-gray-200/80 dark:border-white/10 bg-white/80 dark:bg-[#060215]/80 backdrop-blur-md">
        <div className="flex justify-between items-center max-w-5xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('main')}>
            <LogoIcon />
            <span className="text-xl font-bold text-gray-800 dark:text-white">snap2prompt</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <NavButton active={currentPage === 'main'} onClick={() => setCurrentPage('main')}>
              Tool
            </NavButton>
            <NavButton active={currentPage === 'howToUse'} onClick={() => setCurrentPage('howToUse')}>
              Features
            </NavButton>
            <NavButton active={currentPage === 'faq'} onClick={() => setCurrentPage('faq')}>
              FAQ
            </NavButton>
          </nav>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage('main')}
              className="hidden sm:block px-5 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
            >
              Try Free
            </button>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>
      
      <main className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 flex-grow">
        {currentPage === 'main' && (
           <div className="w-full glass-card rounded-2xl shadow-2xl shadow-black/30 animate-fade-in flex flex-col">
              <div className="p-6 sm:p-8 text-center border-b border-white/10">
                <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400 transition-colors duration-500">AI Image Prompt Generator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-500">Upload an image, choose a style, and let AI craft the perfect creative prompt for you.</p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="flex flex-col space-y-6">
                        <ImageUploader 
                            onImageSelected={handleImageSelected}
                            onClearImage={handleClearImage}
                            imagePreviewUrl={imagePreviewUrl}
                            disabled={isLoading || isProcessingImage}
                            isProcessing={isProcessingImage}
                        />
                        
                        {imageFile && !isProcessingImage && (
                            <>
                                <StyleSelector 
                                    selectedStyle={selectedStyle}
                                    onStyleChange={setSelectedStyle}
                                    disabled={isLoading}
                                />
                                <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                                    <button
                                        onClick={handleGenerateClick}
                                        disabled={isLoading || !imageFile}
                                        className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/30 transition-[shadow,opacity,transform] duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                                    >
                                        {isLoading ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Generating...
                                            </>
                                        ) : 'Generate Prompt'}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="flex flex-col h-full">
                        <div className="flex-grow min-h-[280px] lg:min-h-0">
                          <PromptDisplay 
                              prompt={generatedPrompt}
                              isLoading={isLoading}
                              error={error}
                          />
                        </div>
                        {generatedPrompt && !isLoading && !error && (
                            <div className="flex items-center justify-center gap-4 mt-4 animate-fade-in" style={{ animationDelay: '300ms' }}>
                                <button
                                    onClick={handleCopyClick}
                                    className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-800/50 rounded-md hover:bg-white dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 transition-[background-color] duration-200 glass-card"
                                >
                                    {isCopied ? <CheckIcon /> : <ClipboardIcon />}
                                    {isCopied ? 'Copied!' : 'Copy'}
                                </button>
                                <button
                                    onClick={handleDownloadClick}
                                    className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-800/50 rounded-md hover:bg-white dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 transition-[background-color] duration-200 glass-card"
                                >
                                    <DownloadIcon />
                                    Download
                                </button>
                            </div>
                        )}
                    </div>
                </div>
              </div>
           </div>
        )}
        {currentPage === 'howToUse' && <HowToUse onBack={() => setCurrentPage('main')} />}
        {currentPage === 'faq' && <Faq onBack={() => setCurrentPage('main')} />}
      </main>
    </div>
  );
};

export default App;