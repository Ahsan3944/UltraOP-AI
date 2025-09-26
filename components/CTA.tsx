import React from 'react';

interface CTAProps {
    onStartGenerating: () => void;
}

const CTA: React.FC<CTAProps> = ({ onStartGenerating }) => {
  return (
    <section id="cta" className="w-full bg-gray-900">
      <div className="mx-auto max-w-7xl py-16 px-6 sm:py-24 lg:px-8">
        <div className="relative isolate overflow-hidden bg-gray-900/80 px-6 py-24 text-center shadow-2xl rounded-3xl sm:px-16 border border-gray-700">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Level Up Your Channel?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Stop spending hours on design. Start generating professional thumbnails and videos with the power of AI.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={onStartGenerating}
              className="rounded-md bg-indigo-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-300 active:scale-[0.98]"
            >
              Start Generating Now – 100% Free
            </button>
          </div>
           <div className="absolute -top-24 left-1/2 -z-10 h-[50rem] w-[50rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
            <svg viewBox="0 0 1024 1024" className="h-full w-full text-gray-700/50">
              <defs>
                <pattern id="e229dfec-1068-4f4e-a594-845df057f837" width="200" height="200" x="50%" y={-1} patternUnits="userSpaceOnUse">
                  <path d="M100 200V.5M.5 .5H200" fill="none" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" strokeWidth={0} fill="url(#e229dfec-1068-4f4e-a594-845df057f837)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
