import React, { useState, useEffect } from 'react';
import { fetchSharedItem } from '../services/historyService';
import { HistoryItem, GenerationStatus } from '../types';
import Loader from '../components/Loader';
import VideoDisplay from '../components/VideoDisplay';
import Footer from '../components/Footer';
import AIIcon from '../components/icons/AIIcon';

const ShareHeader: React.FC = () => (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <AIIcon className="h-8 w-8 text-indigo-500"/>
            <a href="/" className="text-2xl font-bold text-white">UltraOP AI</a>
          </div>
          <a href="/" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
            Create Your Own
          </a>
        </div>
      </nav>
    </header>
);


const SharePage: React.FC = () => {
    const [item, setItem] = useState<Omit<HistoryItem, 'id' | 'share_id'> | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const path = window.location.pathname;
        const shareId = path.split('/share/')[1];

        if (shareId) {
            document.title = `Shared Creation - UltraOP AI`;
            fetchSharedItem(shareId)
                .then(data => {
                    setItem(data);
                    document.title = `${data.prompt.substring(0, 50)}... - UltraOP AI`;
                })
                .catch(err => {
                    setError(err.message || 'Could not load this creation.');
                })
                .finally(() => {
                    setIsLoading(false);
                });
        } else {
            setError('No share ID provided.');
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans">
            <ShareHeader />
            <main className="flex-grow flex flex-col items-center p-4 md:p-8">
                <div className="w-full max-w-4xl space-y-8">
                    {isLoading && <Loader message="Loading shared creation..." />}
                    {error && (
                        <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
                            <strong className="font-bold">Error: </strong>
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    {item && (
                        <div className="animate-fade-in">
                            <div className="mb-6">
                                <p className="text-gray-400 text-sm">Prompt:</p>
                                <h1 className="text-2xl md:text-3xl font-semibold text-white">
                                    {item.prompt}
                                </h1>
                            </div>
                            <VideoDisplay
                                videoUrl={item.video_url}
                                thumbnailUrls={item.thumbnail_urls}
                                status={GenerationStatus.Success}
                            />
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SharePage;
