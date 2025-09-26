import React from 'react';
import ImageIcon from './icons/ImageIcon';
import VideoIcon from './icons/VideoIcon';
import SwapIcon from './icons/SwapIcon';
import GamingIcon from './icons/GamingIcon';
import TextIcon from './icons/TextIcon';
import PaletteIcon from './icons/PaletteIcon';

const features = [
  {
    Icon: ImageIcon,
    title: 'Free AI Thumbnails',
    description: 'Generate stunning, high-CTR YouTube thumbnails in seconds. No design skills needed.'
  },
  {
    Icon: VideoIcon,
    title: 'Free AI Videos',
    description: 'Create short video clips from text prompts. Perfect for intros, shorts, and social media content.'
  },
  {
    Icon: SwapIcon,
    title: 'AI Face Swap',
    description: 'Upload your face and let our AI seamlessly integrate it into any thumbnail for a personalized touch.'
  },
  {
    Icon: GamingIcon,
    title: 'Gaming Setups',
    description: 'Quickly generate thumbnails with popular gaming themes, characters, and aesthetics.'
  },
  {
    Icon: TextIcon,
    title: 'Custom Text Overlay',
    description: 'Easily add bold, eye-catching text to your thumbnails to grab your audience\'s attention.'
  },
  {
    Icon: PaletteIcon,
    title: 'Style Presets',
    description: 'Choose from a variety of style presets like Cinematic, Vlog, or Tech to match your channel\'s vibe.'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="w-full bg-gray-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-400">Everything You Need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Ultimate AI Toolkit for YouTubers
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            UltraOP AI provides powerful, free tools to level up your content. From viral thumbnails to engaging video clips, we've got you covered.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col p-6 rounded-lg hover:bg-gray-800/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                  <feature.Icon className="h-6 w-6 flex-none text-indigo-400" aria-hidden="true" />
                  {feature.title}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-300">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Features;