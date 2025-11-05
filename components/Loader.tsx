
import React from 'react';
import { XerticaIsotype } from './Icons';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-16 text-center">
      <div className="relative flex justify-center items-center">
          <div className="absolute h-24 w-24 rounded-full border-t-2 border-b-2 border-[#00BEFF] animate-spin"></div>
          <XerticaIsotype className="h-12 w-12 text-white" />
      </div>
      <h2 className="text-2xl font-bold mt-6 gradient-text">Generating Your Redesign...</h2>
      <p className="text-gray-400 mt-2 max-w-md">The AI is now reimagining your space. This might take a moment.</p>
    </div>
  );
};
