import React, { useState, useCallback, useRef, useEffect } from 'react';
import { MAX_FILE_SIZE, SUPPORTED_FILE_TYPES } from '../constants';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  onClearImage: () => void;
  imagePreviewUrl: string | null;
  disabled: boolean;
  isProcessing: boolean;
}

const UploadIcon: React.FC = React.memo(() => (
  <svg className="w-16 h-16 mx-auto text-cyan-500 dark:text-cyan-400 group-hover:text-cyan-400 dark:group-hover:text-cyan-300 transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
  </svg>
));

const XCircleIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
    </svg>
));

const Corner: React.FC<{position: string}> = ({position}) => {
    const base = "absolute w-5 h-5 border-cyan-500 dark:border-cyan-400 transition-colors duration-500";
    const positions: {[key: string]: string} = {
        'top-left': 'top-0 left-0 border-t-2 border-l-2 rounded-tl-lg',
        'top-right': 'top-0 right-0 border-t-2 border-r-2 rounded-tr-lg',
        'bottom-left': 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg',
        'bottom-right': 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg',
    }
    return <div className={`${base} ${positions[position]}`}></div>
}

const ProcessingSpinner: React.FC = React.memo(() => (
  <div className="flex flex-col items-center justify-center space-y-2" aria-label="Processing image">
    <svg className="animate-spin h-8 w-8 text-purple-500 dark:text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span className="text-gray-600 dark:text-gray-400">Processing...</span>
  </div>
));

const ZoomInIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-white">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z M10.5 7.5v6m3-3h-6" />
    </svg>
));

const CloseIcon: React.FC = React.memo(() => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
));

export const ImageUploader: React.FC<ImageUploaderProps> = React.memo(({ onImageSelected, onClearImage, imagePreviewUrl, disabled, isProcessing }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
      }
    };
    if (isZoomed) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isZoomed]);

  const handleValidation = (file: File) => {
    if (!SUPPORTED_FILE_TYPES.includes(file.type)) {
      setError(`Invalid file type. Please upload a JPEG, PNG, or WEBP.`);
      return false;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError(`File is too large. Maximum size is ${MAX_FILE_SIZE / (1024*1024)}MB.`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleFileChange = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (handleValidation(file)) {
        onImageSelected(file);
      }
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    handleFileChange(e.dataTransfer.files);
  }, [disabled]);
  
  const onDivClick = () => {
    if (!imagePreviewUrl && fileInputRef.current) {
        fileInputRef.current.click();
    }
  }

  const baseClasses = "relative group w-full h-full flex flex-col items-center justify-center rounded-lg transition-[background-color,transform,opacity] duration-500 ease-in-out glass-card";
  const draggingClasses = isDragging ? 'bg-cyan-900/40 scale-105' : 'bg-transparent';
  const disabledClasses = disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer';

  return (
    <div className="w-full h-64 md:h-full">
      {isProcessing ? (
        <div className="w-full h-full flex items-center justify-center glass-card rounded-lg animate-fade-in">
          <ProcessingSpinner />
        </div>
      ) : imagePreviewUrl ? (
        <>
            <div className="relative w-full h-full animate-fade-in group/preview">
                <img src={imagePreviewUrl} alt="Image preview" className="w-full h-full object-contain rounded-lg" loading="lazy" decoding="async" />
                <div 
                    onClick={() => !disabled && setIsZoomed(true)}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 rounded-lg cursor-zoom-in"
                >
                    <ZoomInIcon />
                </div>
                <button
                    onClick={onClearImage}
                    disabled={disabled}
                    className="absolute top-2 right-2 p-1.5 bg-black/40 text-white rounded-full backdrop-blur-sm hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-[background-color,opacity,transform] duration-200 transform hover:scale-110"
                    aria-label="Clear image"
                >
                    <XCircleIcon />
                </button>
            </div>
            {isZoomed && (
                <div 
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
                    onClick={() => setIsZoomed(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Zoomed image view"
                >
                    <img 
                        src={imagePreviewUrl} 
                        alt="Zoomed image preview" 
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    />
                    <button 
                        onClick={() => setIsZoomed(false)}
                        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
                        aria-label="Close zoom view"
                    >
                        <CloseIcon />
                    </button>
                </div>
            )}
        </>
      ) : (
        <div
          onDragEnter={onDragEnter}
          onDragOver={onDragEnter}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={onDivClick}
          className={`${baseClasses} ${draggingClasses} ${disabledClasses}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept={SUPPORTED_FILE_TYPES.join(',')}
            onChange={(e) => handleFileChange(e.target.files)}
            disabled={disabled}
          />
          <div className="relative p-4 w-full h-full flex flex-col items-center justify-center">
             <Corner position="top-left" />
             <Corner position="top-right" />
             <Corner position="bottom-left" />
             <Corner position="bottom-right" />
            <div className="text-center transition-transform duration-500 group-hover:scale-105">
                <UploadIcon />
                <p className="mt-4 text-lg font-medium text-gray-600 dark:text-gray-400">
                  No image selected
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
                    <span className="font-semibold text-purple-600 dark:text-purple-400">Click to upload</span> or drag and drop.
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG, WEBP up to 5MB</p>
                {error && <p className="mt-2 text-xs text-red-600 dark:text-red-400 animate-fade-in transition-colors duration-500">{error}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});