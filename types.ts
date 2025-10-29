
export enum MediaType {
  Movie = 'Movie',
  TVShow = 'TV Show',
}

export interface MediaItem {
  id: string;
  title: string;
  type: MediaType;
  director: string;
  budget: number;
  location: string;
  duration: number; // in minutes
  year: number;
}
