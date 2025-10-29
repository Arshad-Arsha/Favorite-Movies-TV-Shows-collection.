
import React, { useState, useEffect } from 'react';
import { MediaItem, MediaType } from '../types';
import Button from './Button';

interface MediaFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (item: Omit<MediaItem, 'id'> | MediaItem) => void;
  initialData?: MediaItem | null;
  isLoading?: boolean;
}

const MediaFormModal: React.FC<MediaFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<Omit<MediaItem, 'id'>>({
    title: '',
    type: MediaType.Movie,
    director: '',
    budget: 0,
    location: '',
    duration: 0,
    year: new Date().getFullYear(),
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        type: MediaType.Movie,
        director: '',
        budget: 0,
        location: '',
        duration: 0,
        year: new Date().getFullYear(),
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'budget' || name === 'duration' || name === 'year' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (initialData) {
        onSubmit({ ...formData, id: initialData.id });
    } else {
        onSubmit(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" onClick={onClose}>
      <div className="relative w-full max-w-lg p-6 bg-gray-800 rounded-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-medium leading-6 text-white mb-4">
          {initialData ? 'Edit Entry' : 'Add New Entry'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
              <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-300">Type</label>
              <select name="type" id="type" value={formData.type} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2">
                <option value={MediaType.Movie}>Movie</option>
                <option value={MediaType.TVShow}>TV Show</option>
              </select>
            </div>
            <div>
              <label htmlFor="director" className="block text-sm font-medium text-gray-300">Director</label>
              <input type="text" name="director" id="director" value={formData.director} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-300">Budget ($)</label>
              <input type="number" name="budget" id="budget" value={formData.budget} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-300">Location</label>
              <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-300">Duration (min)</label>
              <input type="number" name="duration" id="duration" value={formData.duration} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="year" className="block text-sm font-medium text-gray-300">Year/Time</label>
              <input type="number" name="year" id="year" value={formData.year} onChange={handleChange} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white p-2"/>
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-4">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading}>Cancel</Button>
            <Button type="submit" variant="primary" isLoading={isLoading}>
              {initialData ? 'Save Changes' : 'Add Entry'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MediaFormModal;
