import React, { useState, memo } from 'react';

const ArrowLeftIcon: React.FC = memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
));

const ChevronDownIcon: React.FC<{ isOpen: boolean }> = memo(({ isOpen }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
));

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 dark:border-gray-700/50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-4 px-2"
                aria-expanded={isOpen}
            >
                <h3 className="text-md font-semibold text-gray-800 dark:text-gray-100">{question}</h3>
                <span className="text-purple-500 dark:text-purple-400">
                    <ChevronDownIcon isOpen={isOpen} />
                </span>
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="pb-4 px-2 text-gray-600 dark:text-gray-400 space-y-2">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Faq: React.FC<{ onBack: () => void }> = memo(({ onBack }) => {
    return (
        <div className="animate-fade-in text-gray-800 dark:text-gray-200 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">Frequently Asked Questions</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-10">Have questions? We've got answers. If you don't see your question here, feel free to reach out.</p>

            <div className="space-y-2 glass-card p-4 sm:p-6 rounded-lg">
                <FaqItem question="What is this tool for?">
                    <p>This tool is designed to help creatives, writers, and artists generate detailed, high-quality text prompts from an image. You upload a picture, and our AI analyzes it to create a descriptive prompt that you can use in other AI platforms like Midjourney, DALL-E, or Stable Diffusion to create new art.</p>
                </FaqItem>
                <FaqItem question="Is it free to use?">
                    <p>Yes, this application is completely free to use. It relies on an API key that is managed by the application owner. Just upload your image and start generating prompts!</p>
                </FaqItem>
                <FaqItem question="What happens to my uploaded images? Are they stored?">
                    <p>Your privacy is important. Uploaded images are sent to the AI for analysis and are not stored on our servers. The image is only used for the duration of the request to generate the prompt and is then discarded.</p>
                </FaqItem>
                 <FaqItem question="Which AI art generators work best with these prompts?">
                    <p>The prompts are designed to be versatile and should work well with most major AI art generators. We've seen great results with platforms like Midjourney, Stable Diffusion (and its variants), and DALL-E 3. The 'Technical' style is often best for models that require precise detail, while 'Artistic' and 'Cinematic' are great for more expressive models.</p>
                </FaqItem>
                 <FaqItem question="Why did I get an error when generating a prompt?">
                    <p>Errors can occur for a few reasons. The most common are a temporary issue with the AI service or a problem with the API key configuration. Please try again after a few moments. If the problem persists, it may be an issue with the service itself.</p>
                </FaqItem>
                 <FaqItem question="Can I use the generated prompts for commercial projects?">
                    <p>Absolutely! The prompts generated are yours to use as you see fit, for both personal and commercial projects. Think of them as a creative starting point. However, always be sure to check the terms of service of the final AI art generator you use regarding commercial rights for the images you create.</p>
                </FaqItem>
            </div>

             <div className="text-center mt-12">
                <button
                    onClick={onBack}
                    className="flex items-center justify-center mx-auto px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/30 transition-[shadow,opacity,transform] duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500/50 transform hover:scale-105"
                >
                    <ArrowLeftIcon />
                    Back to Generator
                </button>
            </div>
        </div>
    );
});