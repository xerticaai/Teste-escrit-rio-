
import React from 'react';
import { XerticaLogotype } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <XerticaLogotype className="h-6 text-white" />
        </div>
        <a 
          href="https://xertica.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:inline-block bg-gray-800 text-gray-300 text-sm py-2 px-4 rounded-full hover:bg-gray-700 hover:text-white transition-colors"
        >
          Visit Xertica.ai
        </a>
      </div>
    </header>
  );
};
