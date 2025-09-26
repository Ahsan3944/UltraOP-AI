import React, { useState, useEffect } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import XCircleIcon from './icons/XCircleIcon';
import TwitterIcon from './icons/TwitterIcon';
import FacebookIcon from './icons/FacebookIcon';

interface ShareLinkDisplayProps {
  shareId: string;
  onClose: () => void;
}

const ShareLinkDisplay: React.FC<ShareLinkDisplayProps> = ({ shareId, onClose }) => {
    const [copied, setCopied] = useState(false);
    const shareLink = `${window.location.origin}/share/${shareId}`;
    const shareText = "Check out this AI-generated creation from UltraOP AI!";

    const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(shareText)}`;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(shareLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
            window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

    return (
        <div className="absolute right-0 bottom-full mb-2 w-80 bg-gray-900 border border-indigo-500 rounded-lg shadow-lg p-3 z-10 animate-fade-in-fast" style={{transformOrigin: 'bottom right'}}>
            <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-semibold text-white">Share Link</p>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <XCircleIcon className="w-5 h-5" />
                </button>
            </div>
            <div className="flex items-center space-x-2">
                <input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="flex-grow bg-gray-800 border border-gray-700 rounded-md p-2 text-sm text-gray-300"
                />
                <button
                    onClick={handleCopy}
                    className={`p-2 rounded-md transition-all duration-200 flex-shrink-0 ${copied ? 'bg-green-600 scale-110' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                    aria-label="Copy link"
                >
                    {copied ? <CheckIcon className="w-5 h-5 text-white" /> : <CopyIcon className="w-5 h-5 text-white" />}
                </button>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-700 flex items-center justify-center space-x-4">
                 <a 
                    href={twitterShareUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-white transition-colors" 
                    aria-label="Share on Twitter"
                >
                    <TwitterIcon className="w-6 h-6" />
                </a>
                 <a 
                    href={facebookShareUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-white transition-colors" 
                    aria-label="Share on Facebook"
                 >
                    <FacebookIcon className="w-6 h-6" />
                </a>
            </div>
        </div>
    );
};

export default ShareLinkDisplay;