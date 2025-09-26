import React, { lazy, Suspense } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import VideoDisplay from './components/VideoDisplay';
import Loader from './components/Loader';
import FAQ from './components/FAQ';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { generateMedia } from './services/aiService';
// Fix: Import GenerationOptions from types.ts to resolve circular dependency and export error.
import { GenerationStatus, AspectRatio, GenerationMode, ThumbnailStyle, GenerationOptions } from './types';
import { useState, useCallback, useRef } from 'react';

const AppContent: React.FC = () => {
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.Idle);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [thumbnailUrls, setThumbnailUrls] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [mode, setMode] = useState<GenerationMode>(GenerationMode.VideoAndThumbnails);
  const [optionsToLoad, setOptionsToLoad] = useState<Partial<GenerationOptions> | null>(null);
  
  const generatorRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  
  const { isAuthenticated, user, isLoading: isAuthLoading } = useAuth();

  const handleGenerateMedia = useCallback(async (options: GenerationOptions) => {
    setStatus(GenerationStatus.Loading);
    setVideoUrl(null);
    setThumbnailUrls(null);
    setError(null);
    setLoadingMessage("Warming up the digital canvas...");

    try {
      const result = await generateMedia(
        options,
        (message: string) => {
         setLoadingMessage(message);
      });
      setVideoUrl(result.videoUrl);
      setThumbnailUrls(result.thumbnailUrls);
      setStatus(GenerationStatus.Success);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setStatus(GenerationStatus.Error);
    }
  }, []);

  const handleModeChange = (newMode: GenerationMode) => {
    if (newMode !== mode) {
      setMode(newMode);
      setTimeout(() => {
        faqRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const scrollToGenerator = () => {
    generatorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleRegenerate = useCallback((options: GenerationOptions) => {
    setOptionsToLoad(options);
    scrollToGenerator();
  }, []);

  if (isAuthLoading) {
    return (
       <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans items-center justify-center">
         <Loader message="Authenticating..." />
       </div>
    )
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow flex flex-col items-center">
        {isAuthenticated && user ? (
          <Dashboard onRegenerate={handleRegenerate} />
        ) : (
          <>
            {/* Hero Section */}
            <section ref={generatorRef} id="generator" className="w-full flex flex-col items-center p-4 md:p-8">
              <div className="w-full max-w-4xl space-y-8">
                <div className="text-center">
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
                    Free AI Thumbnail & Video Generator for YouTubers
                  </h1>
                  <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
                    Create Free Thumbnails with AI. Generate Free Videos with AI. Fast, Easy, and Designed for YouTubers.
                  </p>
                </div>

                <PromptForm 
                  onGenerate={handleGenerateMedia} 
                  isLoading={status === GenerationStatus.Loading}
                  mode={mode}
                  setMode={handleModeChange}
                  optionsToLoad={optionsToLoad}
                  onLoaded={() => setOptionsToLoad(null)}
                />

                {status === GenerationStatus.Loading && <Loader message={loadingMessage} />}
                
                {status === GenerationStatus.Error && (
                  <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
                    <strong className="font-bold">Generation Failed: </strong>
                    <span className="block sm:inline">{error}</span>
                  </div>
                )}

                <VideoDisplay videoUrl={videoUrl} thumbnailUrls={thumbnailUrls} status={status} />
              </div>
            </section>

            {/* Features Section */}
            <Features />

            {/* How It Works Section */}
            <HowItWorks />

            {/* FAQ Section */}
            <section ref={faqRef} id="faq" className="w-full flex justify-center p-4 md:p-8 bg-gray-900">
                <div className="w-full max-w-4xl mt-16">
                  <FAQ mode={mode} />
                </div>
            </section>

            {/* Call to Action Section */}
            <CTA onStartGenerating={scrollToGenerator} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

const SharePage = lazy(() => import('./pages/SharePage'));

export default function App() {
  const path = window.location.pathname;

  if (path.startsWith('/share/')) {
    return (
      <Suspense fallback={
        <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans items-center justify-center">
            <Loader message="Loading..." />
        </div>
      }>
        <SharePage />
      </Suspense>
    );
  }

  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
