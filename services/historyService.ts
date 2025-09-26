import { HistoryItem } from '../types';
import { ApiError } from './errors';

export const fetchHistory = async (): Promise<HistoryItem[]> => {
    const response = await fetch('/api/v1/history');

    if (!response.ok) {
        const errorData = await response.json();
        throw new ApiError(errorData.error || 'Failed to fetch history.');
    }

    const historyData = await response.json();
    return historyData;
};

export const createShareLink = async (historyId: number): Promise<{ shareId: string }> => {
    const response = await fetch(`/api/v1/history/${historyId}/share`, {
        method: 'POST',
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new ApiError(errorData.error || 'Failed to create share link.');
    }
    return response.json();
};

export const fetchSharedItem = async (shareId: string): Promise<Omit<HistoryItem, 'id' | 'share_id'>> => {
    const response = await fetch(`/api/v1/share/${shareId}`);

    if (!response.ok) {
        const errorData = await response.json();
        throw new ApiError(errorData.error || 'Failed to fetch shared item.');
    }
    return response.json();
};
