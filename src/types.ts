export type Category = 'Travel' | 'Family' | 'Friends' | 'Nature' | 'Food' | 'Events' | 'Childhood' | 'Favorites';

export interface Photo {
  id: string;
  title: string;
  url: string;
  category: Category;
  date: string;
  year: number;
  location: string;
  description: string;
  cameraInfo?: string;
  likes: number;
  isFavorite?: boolean;
}

export interface Trip {
  id: string;
  destination: string;
  country: string;
  countryCode: string;
  date: string;
  year: number;
  budget: string;
  transportation: string;
  hotel: string;
  favoriteFood: string;
  bestMemories: string;
  tips: string;
  coverImage: string;
  photos: string[];
  durationDays: number;
  weather: string;
}

export interface VisitedCountry {
  code: string;
  name: string;
  flag: string;
  visitYear: number;
  lat: number;
  lng: number;
  photos: string[];
  story: string;
  weather: string;
  localFood: string;
  duration: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  birthday: string;
  avatar: string;
  shortMemory: string;
  photos: string[];
  likes: number;
  category: 'Parents' | 'Siblings' | 'Grandparents' | 'Family Gatherings' | 'Celebrations';
}

export interface Friend {
  id: string;
  name: string;
  nickname: string;
  photo: string;
  howWeMet: string;
  favoriteMemory: string;
  gallery: string[];
}

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  gallery?: string[];
  audioMemo?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  type: 'mp4' | 'youtube' | 'vimeo';
  duration: string;
  location: string;
  caption?: string;
}

export interface BucketListItem {
  id: string;
  title: string;
  category: 'Travel' | 'Adventure' | 'Personal' | 'Skill';
  location?: string;
  completed: boolean;
  completedDate?: string;
  image: string;
  notes: string;
}

export interface FavoriteItem {
  id: string;
  type: 'Places' | 'Foods' | 'Songs' | 'Movies' | 'Books';
  title: string;
  creatorOrLocation: string;
  rating: number; // 1-5
  image: string;
  description: string;
  quoteOrLink?: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  country: string;
  flag: string;
  message: string;
  emoji: string;
  timestamp: string;
}

export interface SiteStats {
  countriesVisited: number;
  citiesExplored: number;
  photosCaptured: number;
  yearsOfMemories: number;
}
