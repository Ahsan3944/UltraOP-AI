
import React, { useState, useRef, useEffect } from 'react';
import { AspectRatio, GenerationMode, ThumbnailStyle } from '../types';
// Fix: Import GenerationOptions from types.ts where it is now defined.
import { GenerationOptions } from '../types';
import UserIcon from './icons/UserIcon';
import XCircleIcon from './icons/XCircleIcon';

interface PromptFormProps {
  onGenerate: (options: GenerationOptions) => void;
  isLoading: boolean;
  mode: GenerationMode;
  setMode: (mode: GenerationMode) => void;
  optionsToLoad: Partial<GenerationOptions> | null;
  onLoaded: () => void;
}

const PromptForm: React.FC<PromptFormProps> = ({ onGenerate, isLoading, mode, setMode, optionsToLoad, onLoaded }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio['16:9']);
  
  // Advanced thumbnail options state
  const [stylePreset, setStylePreset] = useState<ThumbnailStyle>(ThumbnailStyle.Standard);
  const [textOverlay, setTextOverlay] = useState('');
  const [elements, setElements] = useState('');
  const [faceImage, setFaceImage] = useState<File | null>(null);
  const [faceImagePreview, setFaceImagePreview] = useState<string | null>(null);
  const [facePrompt, setFacePrompt] = useState('');
  const [removeFaceBackground, setRemoveFaceBackground] = useState(false);
  const [faceStrength, setFaceStrength] = useState(70); // Default strength 70%
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (optionsToLoad) {
      setPrompt(optionsToLoad.prompt || '');
      setMode(optionsToLoad.mode || GenerationMode.VideoAndThumbnails);
      setAspectRatio(optionsToLoad.aspectRatio || AspectRatio['16:9']);
      setStylePreset(optionsToLoad.stylePreset || ThumbnailStyle.Standard);
      setTextOverlay(optionsToLoad.textOverlay || '');
      setElements(optionsToLoad.elements || '');
      setFacePrompt(optionsToLoad.facePrompt || '');
      setRemoveFaceBackground(optionsToLoad.removeFaceBackground || false);
      setFaceStrength(optionsToLoad.faceStrength ? optionsToLoad.faceStrength * 100 : 70);
      
      // Reset file-based inputs
      clearFaceImage();

      onLoaded(); // Signal that options have been consumed
    }
  }, [optionsToLoad, onLoaded, setMode]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFaceImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFaceImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const clearFaceImage = () => {
    setFaceImage(null);
    setFaceImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate({ 
        prompt, 
        mode, 
        aspectRatio, 
        stylePreset, 
        textOverlay, 
        faceImage, 
        facePrompt, 
        removeFaceBackground, 
        elements, 
        faceStrength: faceStrength / 100 
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g., A cinematic shot of a futuristic city at sunset, flying cars whizzing by..."
        className="w-full h-28 p-4 bg-gray-800 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none text-gray-200 placeholder-gray-500"
        disabled={isLoading}
        aria-label="Video prompt"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
            <label htmlFor="generationMode" className="text-sm font-medium text-gray-400">Generation Mode</label>
            <select 
                id="generationMode"
                value={mode}
                onChange={(e) => setMode(e.target.value as GenerationMode)}
                disabled={isLoading}
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            >
                {Object.values(GenerationMode).map(modeValue => (
                    <option key={modeValue} value={modeValue}>{modeValue}</option>
                ))}
            </select>
        </div>
        <div className="flex flex-col space-y-2">
            <label htmlFor="aspectRatio" className="text-sm font-medium text-gray-400">Aspect Ratio</label>
            <select 
                id="aspectRatio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                disabled={isLoading}
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            >
                {Object.values(AspectRatio).map(ratio => (
                    <option key={ratio} value={ratio}>{ratio}</option>
                ))}
            </select>
        </div>
      </div>

      {mode === GenerationMode.ThumbnailsOnly && (
        <div className="p-4 border-2 border-dashed border-gray-700 rounded-lg space-y-4 animate-fade-in">
          <h3 className="text-lg font-semibold text-center text-gray-300">Advanced Thumbnail Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-2">
                  <label htmlFor="stylePreset" className="text-sm font-medium text-gray-400">Style Preset</label>
                  <select
                      id="stylePreset"
                      value={stylePreset}
                      onChange={(e) => setStylePreset(e.target.value as ThumbnailStyle)}
                      disabled={isLoading}
                      className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  >
                      {Object.values(ThumbnailStyle).map(style => (
                          <option key={style} value={style}>{style}</option>
                      ))}
                  </select>
              </div>
              <div className="flex flex-col space-y-2">
                  <label htmlFor="textOverlay" className="text-sm font-medium text-gray-400">Text Overlay</label>
                  <input
                      id="textOverlay"
                      type="text"
                      value={textOverlay}
                      onChange={(e) => setTextOverlay(e.target.value)}
                      placeholder="e.g., 'EPIC VLOG'"
                      disabled={isLoading}
                      className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  />
              </div>
          </div>
          <div className="flex flex-col space-y-2">
                <label htmlFor="elements" className="text-sm font-medium text-gray-400">Add Elements / Stickers</label>
                <input
                    id="elements"
                    type="text"
                    value={elements}
                    onChange={(e) => setElements(e.target.value)}
                    placeholder="e.g., 'red arrow', 'fire emoji 🔥', 'glowing circle'"
                    disabled={isLoading}
                    className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                />
            </div>
          <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-400">Upload Face (Optional)</label>
              <div className="flex items-center gap-4">
                  <input
                      type="file"
                      id="faceUpload"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      disabled={isLoading}
                      accept="image/png, image/jpeg"
                      className="hidden"
                  />
                  <label
                      htmlFor="faceUpload"
                      className={`flex-grow flex items-center justify-center gap-2 p-2.5 border-2 border-gray-700 rounded-lg text-gray-300 transition-colors duration-200 ${isLoading ? 'cursor-not-allowed bg-gray-800' : 'cursor-pointer bg-gray-800 hover:border-indigo-500'}`}
                  >
                      <UserIcon className="w-5 h-5"/>
                      <span>{faceImage ? 'Change Image' : 'Select Image'}</span>
                  </label>
                  {faceImagePreview && (
                      <div className="relative">
                          <img src={faceImagePreview} alt="Face preview" className="w-12 h-12 rounded-full object-cover" />
                          <button
                              type="button"
                              onClick={clearFaceImage}
                              disabled={isLoading}
                              className="absolute -top-1 -right-1 bg-gray-700 rounded-full text-white hover:bg-red-500 transition-colors"
                              aria-label="Remove image"
                          >
                              <XCircleIcon className="w-5 h-5"/>
                          </button>
                      </div>
                  )}
              </div>
          </div>

          {faceImage && (
              <div className="space-y-4 p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="facePrompt" className="text-sm font-medium text-gray-400">Face Prompt</label>
                    <input
                        id="facePrompt"
                        type="text"
                        value={facePrompt}
                        onChange={(e) => setFacePrompt(e.target.value)}
                        placeholder="e.g., 'make the character smile', 'add glasses'"
                        disabled={isLoading}
                        className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                    />
                  </div>
                  <div className="flex items-center">
                      <input
                          id="removeFaceBackground"
                          type="checkbox"
                          checked={removeFaceBackground}
                          onChange={(e) => setRemoveFaceBackground(e.target.checked)}
                          disabled={isLoading}
                          className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 rounded focus:ring-indigo-500"
                      />
                      <label htmlFor="removeFaceBackground" className="ml-2 text-sm font-medium text-gray-300">
                          Remove background from face
                      </label>
                  </div>
                   <div className="flex flex-col space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor="faceStrength" className="text-sm font-medium text-gray-400">
                          Face Swap Strength
                        </label>
                        <span className="text-sm font-semibold text-indigo-300">{faceStrength}%</span>
                      </div>
                      <input
                        id="faceStrength"
                        type="range"
                        min="10"
                        max="100"
                        step="10"
                        value={faceStrength}
                        onChange={(e) => setFaceStrength(Number(e.target.value))}
                        disabled={isLoading}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-indigo-500"
                      />
                    </div>
              </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="w-full flex items-center justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 active:scale-[0.98]"
      >
        {isLoading ? (
            <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
            </>
        ) : 'Generate'}
      </button>
    </form>
  );
};

export default PromptForm;
