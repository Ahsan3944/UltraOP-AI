import React, { useState } from 'react';
import { HistoryItem as HistoryItemType, GenerationOptions } from '../types';
import { createShareLink } from '../services/historyService';
import ShareIcon from './icons/ShareIcon';
import SpinnerIcon from './icons/SpinnerIcon';
import ShareLinkDisplay from './ShareLinkDisplay';

interface HistoryItemProps {
  item: HistoryItemType;
  onRegenerate: (options: GenerationOptions) => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item, onRegenerate }) => {
  const previewUrl = item.thumbnail_urls?.[0] || item.video_url;

  const [isSharing, setIsSharing] = useState(false);
  const [shareId, setShareId] = useState<string | null>(item.share_id || null);
  const [showShareLink, setShowShareLink] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const handleShare = async () => {
    if (showShareLink) {
        setShowShareLink(false);
        return;
    }

    if (shareId) {
      setShowShareLink(true);
      return;
    }

    setIsSharing(true);
    try {
      const result = await createShareLink(item.id);
      setShareId(result.shareId);
      setShowShareLink(true);
    } catch (error) {
      console.error("Failed to create share link", error);
      // In a real app, you might show a toast notification here
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="relative bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col md:flex-row gap-4 hover:border-indigo-500 transition-colors duration-200 animate-fade-in">
      {previewUrl && (
        <div className="flex-shrink-0 w-full md:w-48 h-28">
          <img src={previewUrl} alt="Generation preview" className="w-full h-full object-cover rounded-md bg-gray-700" />
        </div>
      )}
      <div className="flex-grow">
        <p className="text-gray-300 font-semibold line-clamp-2" title={item.prompt}>{item.prompt}</p>
        <div className="text-xs text-gray-500 mt-2 flex flex-wrap gap-x-3 gap-y-1">
          <span>{formatDate(item.created_at)}</span>
          <span className="font-semibold">{item.options.mode}</span>
          <span>{item.options.aspectRatio}</span>
        </div>
      </div>
      <div className="flex-shrink-0 flex items-center gap-2">
        <button
          onClick={handleShare}
          disabled={isSharing}
          className="p-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors text-sm disabled:opacity-50 disabled:cursor-wait"
          aria-label="Share this creation"
        >
          {isSharing ? <SpinnerIcon /> : <ShareIcon className="w-5 h-5" />}
        </button>
        <button
          onClick={() => onRegenerate(item.options)}
          className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors text-sm"
        >
          Re-generate
        </button>
      </div>
       {showShareLink && shareId && (
        <ShareLinkDisplay
          shareId={shareId}
          onClose={() => setShowShareLink(false)}
        />
      )}
    </div>
  );
};

export default HistoryItem;
