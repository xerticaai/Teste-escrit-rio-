
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { generateRedesign } from './services/geminiService';
import { ArrowPathIcon, SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setImageFile(file);
      setGeneratedImage(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRedesign = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const generatedImageData = await generateRedesign(imageFile);
      setGeneratedImage(`data:image/png;base64,${generatedImageData}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? `An error occurred: ${err.message}`
          : 'An unknown error occurred during image generation.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);
  
  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setImageFile(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#111827] text-gray-200">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AI-Powered Office <span className="gradient-text">Makeover</span>
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            Upload your office photo and watch our AI redesign it with the Xertica retro-futuristic brand identity. Transform your workspace with a single click.
          </p>
        </div>

        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative my-6 max-w-2xl mx-auto" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!originalImage && <ImageUploader onImageUpload={handleImageUpload} />}
        
        {originalImage && !isLoading && !generatedImage && (
           <div className="flex flex-col items-center gap-6 mt-8">
             <div className="w-full max-w-2xl p-2 bg-gray-800/50 rounded-lg border border-gray-700">
                <img src={originalImage} alt="Uploaded office" className="rounded-md w-full" />
             </div>
             <div className="flex flex-col sm:flex-row gap-4">
                <button
                onClick={handleRedesign}
                disabled={isLoading}
                className="bg-gradient-to-r from-[#00BEFF] to-[#C0FF7D] text-black font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                <SparklesIcon className="w-6 h-6" />
                Redesign My Office!
                </button>
                <button
                    onClick={handleReset}
                    className="bg-gray-700 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                    <ArrowPathIcon className="w-5 h-5" />
                    Start Over
                </button>
            </div>
           </div>
        )}

        {isLoading && <Loader />}

        {originalImage && generatedImage && (
            <>
              <ResultDisplay originalImage={originalImage} generatedImage={generatedImage} />
               <div className="text-center mt-8">
                <button
                    onClick={handleReset}
                    className="bg-gray-700 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center gap-2 mx-auto"
                >
                    <ArrowPathIcon className="w-5 h-5" />
                    Try Another Image
                </button>
               </div>
            </>
        )}

      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini. Designed with Xertica.ai Brand Kit.</p>
      </footer>
    </div>
  );
};

export default App;
