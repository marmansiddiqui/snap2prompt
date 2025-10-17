import React from 'react';

interface HowToUseProps {
    onBack: () => void;
}

const ArrowLeftIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
));

const Step: React.FC<{ number: number; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 flex flex-col items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 text-white font-bold text-lg shadow-md">
            {number}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">{title}</h3>
            <div className="text-gray-600 dark:text-gray-400 space-y-2">{children}</div>
        </div>
    </div>
);

export const HowToUse: React.FC<HowToUseProps> = React.memo(({ onBack }) => {
    return (
        <div className="animate-fade-in text-gray-800 dark:text-gray-200 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">How It Works</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-10">Turn any image into a powerful, creative prompt for AI art generators. Here's how:</p>
            
            <div className="space-y-8">
                <Step number={1} title="Upload Your Image">
                   <p>Start by providing an image. You can either <strong>click the upload area</strong> to browse your files or simply <strong>drag and drop</strong> an image directly into the box. Once uploaded, you'll see a preview. You can clear it anytime using the 'X' button.</p>
                   <p className="text-sm text-gray-500 dark:text-gray-500">We support common formats like <strong>JPG, PNG, and WEBP</strong>, with a maximum file size of 5MB.</p>
                </Step>
                <Step number={2} title="Choose a Style">
                    <p>This is where you tell the AI <em>how</em> to think about your image. Each style produces a radically different type of description. Experiment to see what works best for your vision!</p>
                    <ul className="list-disc list-inside mt-2 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                        <li><span className="font-semibold text-gray-700 dark:text-gray-300">Artistic:</span> Creates poetic, evocative descriptions. Perfect for creating fine art, dreamy landscapes, or expressive portraits. It focuses on mood, color theory, and emotional impact.</li>
                        <li><span className="font-semibold text-gray-700 dark:text-gray-300">Cinematic:</span> Describes the image like a shot from a movie. It details camera angles, lighting techniques (like 'golden hour' or 'noir lighting'), lens type, and overall filmic mood. Use this for dramatic or action-oriented scenes.</li>
                        <li><span className="font-semibold text-gray-700 dark:text-gray-300">Narrative:</span> Weaves a story around your image. It imagines the characters, the setting, and what might be happening just out of frame. Ideal for images with people or scenes that feel like part of a larger story.</li>
                        <li><span className="font-semibold text-gray-700 dark:text-gray-300">Technical:</span> Provides a precise, almost scientific breakdown of the image. It lists objects, their specific colors, textures, and positions. Use this when you want to recreate an image with high fidelity or for architectural and product visuals.</li>
                    </ul>
                </Step>
                 <Step number={3} title="Generate the Prompt">
                    <p>With your image uploaded and style selected, hit the <strong>"Generate Prompt"</strong> button.</p>
                    <p>In just a few moments, the app securely sends your image to a powerful AI, which analyzes it according to your chosen style. The AI then crafts a unique, detailed prompt and sends it back to you.</p>
                </Step>
                 <Step number={4} title="Use Your Prompt">
                    <p>Your new prompt will appear in the box with a satisfying typing effect. Now you're ready to create!</p>
                    <p>Use the <strong className="text-purple-500 dark:text-purple-400">Copy</strong> button to grab the text, then paste it into your favorite AI art platform (like Midjourney, Stable Diffusion, DALL-E, etc.). You can also <strong className="text-purple-500 dark:text-purple-400">Download</strong> the prompt as a text file to save it for later.</p>
                </Step>
            </div>
            
            <div className="mt-12">
                 <h3 className="text-xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">Tips for Success</h3>
                 <div className="grid md:grid-cols-2 gap-6 text-sm">
                    <div className="glass-card p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Quality In, Quality Out</h4>
                        <p className="text-gray-600 dark:text-gray-400">A blurry or low-resolution image will result in a generic prompt. The clearer the input image, the more detailed and accurate the AI's description will be.</p>
                    </div>
                     <div className="glass-card p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Experiment Freely</h4>
                        <p className="text-gray-600 dark:text-gray-400">Don't hesitate to generate prompts for the same image using different styles. You'll uncover surprising creative angles and find the perfect phrasing for your idea.</p>
                    </div>
                     <div className="glass-card p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Be the Final Editor</h4>
                        <p className="text-gray-600 dark:text-gray-400">Think of the generated text as an expert starting point. Feel free to add, remove, or change words to fine-tune the prompt until it perfectly matches your vision.</p>
                    </div>
                     <div className="glass-card p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Combine and Conquer</h4>
                        <p className="text-gray-600 dark:text-gray-400">Try taking the best parts of a 'Cinematic' prompt and merging them with a 'Narrative' one to create a hybrid prompt that is uniquely powerful.</p>
                    </div>
                 </div>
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