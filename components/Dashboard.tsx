import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { fetchHistory } from '../services/historyService';
import { HistoryItem, GenerationOptions } from '../types';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import HistoryList from './HistoryList';
import HistoryIcon from './icons/HistoryIcon';

const InfoDisplay: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
     <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-semibold text-indigo-300">{label}</p>
                <pre className="text-gray-300 overflow-x-auto mt-1">
                    <code>{value}</code>
                </pre>
            </div>
            <button onClick={handleCopy} className="ml-4 p-2 rounded-md bg-gray-700 hover:bg-gray-600 transition-all duration-200 active:scale-90 flex-shrink-0">
                {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5 text-gray-300" />}
            </button>
        </div>
    </div>
  );
};

interface DashboardProps {
  onRegenerate: (options: GenerationOptions) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onRegenerate }) => {
  const { user } = useAuth();
  const [apiKey, setApiKey] = useState(user?.apiKey || null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.apiKey) {
      setApiKey(user.apiKey);
    }
  }, [user]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        setIsHistoryLoading(true);
        const historyData = await fetchHistory();
        setHistory(historyData);
      } catch (err) {
        setHistoryError('Failed to load generation history.');
      } finally {
        setIsHistoryLoading(false);
      }
    };
    loadHistory();
  }, []);

  if (!user) {
    return null; 
  }

  return (
    <section id="dashboard" className="w-full flex flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Welcome, {user.displayName}!
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Manage your API access and view your generation history below.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">Your API Credentials</h2>
            
            {apiKey && (
                 <div className="bg-yellow-900/50 border border-yellow-500 text-yellow-300 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">Please save your API Key! </strong>
                    <span className="block sm:inline">This is the only time it will be shown. Keep it secure.</span>
                </div>
            )}

            {apiKey && <InfoDisplay label="Your New API Key" value={apiKey} />}
            
            <InfoDisplay label="Your Client ID" value={user.clientId} />
        </div>

        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-3">
              <HistoryIcon className="w-7 h-7 text-indigo-400" />
              <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">Generation History</h2>
            </div>
            
            {isHistoryLoading ? (
              <p className="text-gray-400 text-center py-4">Loading history...</p>
            ) : historyError ? (
              <p className="text-red-400 text-center py-4">{historyError}</p>
            ) : history.length > 0 ? (
              <HistoryList history={history} onRegenerate={onRegenerate} />
            ) : (
              <p className="text-gray-400 text-center py-4">You haven't generated any media yet. Your creations will appear here.</p>
            )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
