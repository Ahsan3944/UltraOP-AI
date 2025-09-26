import React from 'react';
import { HistoryItem as HistoryItemType, GenerationOptions } from '../types';
import HistoryItem from './HistoryItem';

interface HistoryListProps {
  history: HistoryItemType[];
  onRegenerate: (options: GenerationOptions) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onRegenerate }) => {
  return (
    <div className="space-y-4">
      {history.map((item) => (
        <HistoryItem key={item.id} item={item} onRegenerate={onRegenerate} />
      ))}
    </div>
  );
};

export default HistoryList;
