
import React, { useState, useEffect, useCallback } from 'react';
import { MediaItem } from './types';
import * as mediaService from './services/mediaService';
import Header from './components/Header';
import MediaTable from './components/MediaTable';
import MediaFormModal from './components/MediaFormModal';
import ConfirmationModal from './components/ConfirmationModal';

const App: React.FC = () => {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MediaItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ITEMS_PER_PAGE = 20;

  const loadMoreItems = useCallback(() => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    mediaService.fetchMediaItems(page, ITEMS_PER_PAGE).then(({ data, hasMore: newHasMore }) => {
      setMediaItems((prev) => [...prev, ...data]);
      setPage((prev) => prev + 1);
      setHasMore(newHasMore);
      setIsLoading(false);
    });
  }, [page, isLoading, hasMore]);

  useEffect(() => {
    loadMoreItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenAddNew = () => {
    setEditingItem(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (item: MediaItem) => {
    setEditingItem(item);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (item: MediaItem) => {
    setDeletingItem(item);
    setIsConfirmModalOpen(true);
  };

  const handleFormSubmit = async (itemData: Omit<MediaItem, 'id'> | MediaItem) => {
    setIsSubmitting(true);
    if ('id' in itemData) {
      // Update
      const updatedItem = await mediaService.updateMediaItem(itemData);
      setMediaItems(mediaItems.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    } else {
      // Add
      const newItem = await mediaService.addMediaItem(itemData);
      setMediaItems([newItem, ...mediaItems]);
    }
    setIsSubmitting(false);
    setIsFormModalOpen(false);
  };

  const handleDeleteConfirm = async () => {
    if (deletingItem) {
      setIsSubmitting(true);
      await mediaService.deleteMediaItem(deletingItem.id);
      setMediaItems(mediaItems.filter((item) => item.id !== deletingItem.id));
      setIsSubmitting(false);
      setIsConfirmModalOpen(false);
      setDeletingItem(null);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Header onAddNew={handleOpenAddNew} />
      <main>
        <MediaTable
          items={mediaItems}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
          loadMore={loadMoreItems}
          hasMore={hasMore}
          isLoading={isLoading}
        />
      </main>

      <MediaFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingItem}
        isLoading={isSubmitting}
      />

      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Entry"
        message={`Are you sure you want to delete "${deletingItem?.title}"? This action cannot be undone.`}
        isLoading={isSubmitting}
      />
    </div>
  );
};

export default App;
