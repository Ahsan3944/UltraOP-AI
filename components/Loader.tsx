
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="text-center p-8 bg-gray-800/50 border border-gray-700 rounded-lg">
      <div className="flex justify-center items-center mb-4">
        <div className="w-12 h-12 border-4 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>
      </div>
      <p className="text-indigo-300 text-lg font-medium transition-opacity duration-500 animate-pulse">{message}</p>
      <p className="text-gray-400 mt-2 text-sm">AI video generation can take a few minutes. Please be patient.</p>
    </div>
  );
};

export default Loader;