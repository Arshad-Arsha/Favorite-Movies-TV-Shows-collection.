
import { MediaItem, MediaType } from '../types';

let mockData: MediaItem[] = Array.from({ length: 100 }, (_, i) => ({
  id: `id_${i + 1}`,
  title: `The Great Adventure ${i + 1}`,
  type: i % 2 === 0 ? MediaType.Movie : MediaType.TVShow,
  director: `Director ${String.fromCharCode(65 + (i % 26))}`,
  budget: Math.floor(Math.random() * 200_000_000) + 10_000_000,
  location: `Location ${i + 1}`,
  duration: Math.floor(Math.random() * 60) + 90,
  year: 2000 + (i % 25),
}));

const SIMULATED_DELAY = 500;

export const fetchMediaItems = (page: number, limit: number): Promise<{ data: MediaItem[], hasMore: boolean }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * limit;
      const end = start + limit;
      const data = mockData.slice(start, end);
      const hasMore = end < mockData.length;
      resolve({ data, hasMore });
    }, SIMULATED_DELAY);
  });
};

export const addMediaItem = (item: Omit<MediaItem, 'id'>): Promise<MediaItem> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newItem: MediaItem = {
        ...item,
        id: `id_${Date.now()}`,
      };
      mockData.unshift(newItem);
      resolve(newItem);
    }, SIMULATED_DELAY);
  });
};

export const updateMediaItem = (updatedItem: MediaItem): Promise<MediaItem> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockData.findIndex((item) => item.id === updatedItem.id);
      if (index !== -1) {
        mockData[index] = updatedItem;
        resolve(updatedItem);
      } else {
        reject(new Error('Item not found'));
      }
    }, SIMULATED_DELAY);
  });
};

export const deleteMediaItem = (id: string): Promise<{ id: string }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockData.findIndex((item) => item.id === id);
      if (index !== -1) {
        mockData.splice(index, 1);
        resolve({ id });
      } else {
        reject(new Error('Item not found'));
      }
    }, SIMULATED_DELAY);
  });
};
