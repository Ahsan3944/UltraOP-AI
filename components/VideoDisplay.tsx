import React from 'react';
import { GenerationStatus } from '../types';

interface VideoDisplayProps {
  videoUrl: string | null;
  thumbnailUrls: string[] | null;
  status: GenerationStatus;
}

const VideoDisplay: React.FC<VideoDisplayProps> = ({ videoUrl, thumbnailUrls, status }) => {
  const hasVideo = !!videoUrl;
  const hasThumbnails = thumbnailUrls && thumbnailUrls.length > 0;

  if (status === GenerationStatus.Idle && !hasVideo && !hasThumbnails) {
    return (
      <div className="aspect-video w-full bg-gray-800 rounded-lg animate-pulse"></div>
    );
  }

  if (!hasVideo && !hasThumbnails) {
    return null;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {hasVideo && (
        <div>
          <video
            key={videoUrl}
            src={videoUrl}
            poster={thumbnailUrls?.[0] ?? undefined}
            controls
            className="w-full aspect-video rounded-lg bg-black shadow-lg"
            autoPlay
            loop
          >
            Your browser does not support the video tag.
          </video>
          <div className="mt-4">
              <a
              href={videoUrl}
              download="motion-vfx-generated-video.mp4"
              className="w-full block text-center py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-300"
              >
              Download Video
              </a>
          </div>
        </div>
      )}

      {hasThumbnails && (
        <div className={`space-y-4 ${hasVideo ? 'pt-6 border-t border-gray-700' : ''}`}>
            <h3 className="text-xl font-semibold text-center text-gray-200">Download Thumbnails</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {thumbnailUrls.map((url, index) => (
                    <div key={index} className="space-y-2 group">
                        <img src={url} alt={`Generated thumbnail ${index + 1}`} className="rounded-lg w-full aspect-video object-cover shadow-lg transition-transform duration-300 group-hover:scale-105" />
                        <a
                            href={url}
                            download={`motion-vfx-thumbnail-${index + 1}.png`}
                            className="w-full block text-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-500 transition-all duration-300"
                        >
                            Download
                        </a>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default VideoDisplay;