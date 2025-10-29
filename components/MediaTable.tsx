
import React, { useRef, useCallback } from 'react';
import { MediaItem } from '../types';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';

interface MediaTableProps {
  items: MediaItem[];
  onEdit: (item: MediaItem) => void;
  onDelete: (item: MediaItem) => void;
  loadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
}

const MediaTable: React.FC<MediaTableProps> = ({ items, onEdit, onDelete, loadMore, hasMore, isLoading }) => {
  const observer = useRef<IntersectionObserver | null>(null);
  const lastElementRef = useCallback(
    (node: HTMLTableRowElement) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore, loadMore]
  );

  return (
    <div className="overflow-x-auto rounded-lg shadow-lg">
      <table className="min-w-full divide-y divide-gray-700 bg-gray-800">
        <thead className="bg-gray-800 sticky top-0">
          <tr>
            {['Title', 'Type', 'Director', 'Budget', 'Location', 'Duration', 'Year', 'Actions'].map((header) => (
              <th
                key={header}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {items.map((item, index) => {
            const isLastElement = items.length === index + 1;
            return (
              <tr
                key={item.id}
                ref={isLastElement ? lastElementRef : null}
                className="hover:bg-gray-700 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{item.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.director}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">${item.budget.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.location}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.duration} min</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.year}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-4">
                    <button onClick={() => onEdit(item)} className="text-indigo-400 hover:text-indigo-300">
                      <PencilIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => onDelete(item)} className="text-red-400 hover:text-red-300">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {isLoading && (
        <div className="flex justify-center items-center p-4">
          <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}
       {!hasMore && items.length > 0 && (
         <p className="text-center p-4 text-gray-500">No more items to load.</p>
       )}
    </div>
  );
};

export default MediaTable;
