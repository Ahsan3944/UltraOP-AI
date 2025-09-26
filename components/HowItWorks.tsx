import React from 'react';

const steps = [
  {
    name: 'Step 1: Describe Your Vision',
    description: 'Write a simple text prompt describing the thumbnail or video you want to create. Be as descriptive as you like—the AI loves details!',
  },
  {
    name: 'Step 2: Customize Your Options',
    description: 'Choose your generation mode, aspect ratio, and use advanced tools like Face Swap or Text Overlay to make your creation unique.',
  },
  {
    name: 'Step 3: Generate & Download',
    description: 'Click "Generate" and watch the AI bring your idea to life. Download your high-quality video or thumbnails for free and upload them to YouTube.',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="w-full py-16 sm:py-24 bg-gray-900/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-400">Simple & Fast</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Create in Three Easy Steps
            </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-12 text-center lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.name} className="relative">
                <div className="flex items-center justify-center text-4xl font-bold text-indigo-500 bg-gray-800 rounded-full h-16 w-16 mx-auto mb-6">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-white">{step.name}</h3>
                <p className="mt-4 text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
