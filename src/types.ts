export type MediaType = 'image' | 'video';

export type MediaItem = {
  uri: string;
  type: MediaType;
};

export type Spot = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  media: MediaItem[];
  createdAt: number;
};

export type NewSpot = Omit<Spot, 'id' | 'createdAt'>;
