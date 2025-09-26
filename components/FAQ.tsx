import React, { useState, useMemo, useEffect } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';
import { GenerationMode } from '../types';

const faqContent = {
  shared: [
    {
      question: 'Is this AI thumbnail maker truly free?',
      answer: 'Yes, UltraOP AI is a 100% free YouTube thumbnail maker. You can generate unlimited thumbnails for your gaming, vlog, or tech channels without any cost. Our goal is to provide the best free AI tools for YouTubers.',
    },
    {
      question: 'What makes UltraOP AI the best YouTube thumbnail generator?',
      answer: 'UltraOP AI is designed specifically for YouTubers. We offer advanced features like Face Swap, text overlays, and style presets for various niches like gaming and tech. Combined with being completely free, it\'s a powerful tool for creators to improve their click-through rate (CTR).',
    },
  ],
  video: [
    {
      question: 'How does the AI video generator work?',
      answer: 'Our free AI video generator transforms your text prompts into short video clips. Simply describe the scene you want, and the AI will create the video for you. It\'s perfect for intros, B-roll, or social media content.',
    },
    {
      question: 'How long does the video generation take?',
      answer: 'AI video generation is a complex process and can take several minutes. Thumbnails are much faster. We provide on-screen updates so you know the status of your creation.',
    },
  ],
  thumbnails: [
     {
      question: 'Can I use my own face in the thumbnails?',
      answer: 'Absolutely! The Face Swap feature allows you to upload a photo of your face and the AI will intelligently place it onto the main character in the thumbnail, creating a custom, high-CTR thumbnail in seconds.',
    },
    {
      question: 'How do the advanced thumbnail options work?',
      answer: 'In "Thumbnails Only" mode, you unlock powerful tools. Apply style presets for a professional look, add text overlays for titles, and even insert elements like arrows or emojis to make your design stand out.',
    },
  ],
};

const FaqItem: React.FC<{ item: { question: string, answer: string }, isOpen: boolean, onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b-2 border-gray-800">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-5 text-left text-lg font-semibold text-gray-200"
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <ChevronDownIcon className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-4 text-gray-400">{item.answer}</p>
        </div>
      </div>
    </div>
  );
};

interface FAQProps {
  mode: GenerationMode;
}

const FAQ: React.FC<FAQProps> = ({ mode }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    setOpenIndex(0);
  }, [mode]);

  const faqData = useMemo(() => {
    switch (mode) {
      case GenerationMode.VideoOnly:
        return [...faqContent.shared, ...faqContent.video];
      case GenerationMode.ThumbnailsOnly:
        return [...faqContent.shared, ...faqContent.thumbnails];
      case GenerationMode.VideoAndThumbnails:
      default:
        return [...faqContent.shared, ...faqContent.video, ...faqContent.thumbnails];
    }
  }, [mode]);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full mx-auto p-8 bg-gray-900/50 border border-gray-700 rounded-lg">
      <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <FaqItem
            key={index}
            item={item}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
