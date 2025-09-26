
import { GenerationResult } from '../types';
// Fix: Import GenerationOptions from types.ts where it is now defined.
import { GenerationOptions } from "../types";
import { ApiError } from './errors';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

export const generateMedia = async (
  options: GenerationOptions,
  onProgress: (message: string) => void // onProgress is currently unused but kept for potential future streaming
): Promise<GenerationResult> => {
    
    const body: Record<string, any> = { ...options };
    
    if (options.faceImage) {
        body.faceImage = await fileToBase64(options.faceImage);
    }

    const response = await fetch('/api/v1/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new ApiError(errorData.error || 'Failed to generate media.');
    }

    const result = await response.json();
    return result;
};
