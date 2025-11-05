
import React from 'react';

interface ResultDisplayProps {
  originalImage: string;
  generatedImage: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage }) => {
  return (
    <div className="mt-8 md:mt-12 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-400">Before</h2>
          <div className="w-full rounded-lg overflow-hidden border-2 border-gray-700 shadow-lg">
            <img src={originalImage} alt="Original Office" className="w-full h-auto object-contain" />
          </div>
        </div>
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-4 gradient-text">After</h2>
           <div className="w-full rounded-lg overflow-hidden border-2 gradient-border shadow-lg shadow-cyan-500/20">
            <img src={generatedImage} alt="Generated Redesign" className="w-full h-auto object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
};
