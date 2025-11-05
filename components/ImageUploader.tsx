
import React, { useCallback, useState } from 'react';
import { PhotoIcon } from './Icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (files: FileList | null) => {
    if (files && files.length > 0) {
      onImageUpload(files[0]);
    }
  };
  
  const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  }, [onImageUpload]);


  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div 
        className={`relative block w-full rounded-lg border-2 border-dashed p-12 text-center hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00BEFF] transition-colors duration-300 ${isDragging ? 'border-[#00BEFF] bg-gray-800/50' : 'border-gray-700'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <PhotoIcon className="mx-auto h-12 w-12 text-gray-500" />
        <span className="mt-2 block text-sm font-medium text-gray-400">
          <label
            htmlFor="file-upload"
            className="relative cursor-pointer rounded-md font-semibold text-[#00BEFF] focus-within:outline-none focus-within:ring-2 focus-within:ring-[#00BEFF] focus-within:ring-offset-2 focus-within:ring-offset-gray-900 hover:text-[#5CD5FF]"
          >
            Upload a file
            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={(e) => handleFileChange(e.target.files)} />
          </label>
          {' '}or drag and drop
        </span>
        <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
      </div>
    </div>
  );
};
