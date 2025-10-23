
import React, { useState, useCallback } from 'react';
import { generateImage } from './services/geminiService';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import AspectRatioSelector from './components/AspectRatioSelector';
import ImageDisplay from './components/ImageDisplay';
import { AspectRatio } from './types';
import { ASPECT_RATIOS } from './constants';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(ASPECT_RATIOS[0]);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateImage(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err) {
      console.error('Image generation failed:', err);
      setError('Failed to generate image. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8 space-y-8">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">1. Describe your image</h2>
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          </div>
          
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">2. Choose an aspect ratio</h2>
            <AspectRatioSelector
              selectedRatio={aspectRatio}
              setSelectedRatio={setAspectRatio}
              disabled={isLoading}
            />
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 min-h-[400px] flex flex-col justify-center items-center">
             <h2 className="text-xl font-semibold text-cyan-400 mb-4 self-start">3. Your generated image</h2>
            <ImageDisplay 
              isLoading={isLoading} 
              generatedImage={generatedImage} 
              error={error} 
            />
          </div>
        </main>
         <footer className="text-center mt-12 text-gray-500">
            <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
