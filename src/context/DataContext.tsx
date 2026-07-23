import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Photo,
  Trip,
  VisitedCountry,
  FamilyMember,
  Friend,
  TimelineEvent,
  VideoItem,
  BucketListItem,
  FavoriteItem,
  GuestbookEntry,
  SiteStats,
} from '../types';
import {
  initialPhotos,
  initialTrips,
  initialVisitedCountries,
  initialFamily,
  initialFriends,
  initialTimelineEvents,
  initialVideos,
  initialBucketList,
  initialFavorites,
  initialGuestbook,
  initialStats,
  initialProfile,
} from '../data/initialData';

interface DataContextType {
  profile: typeof initialProfile;
  stats: SiteStats;
  photos: Photo[];
  trips: Trip[];
  visitedCountries: VisitedCountry[];
  family: FamilyMember[];
  friends: Friend[];
  timelineEvents: TimelineEvent[];
  videos: VideoItem[];
  bucketList: BucketListItem[];
  favorites: FavoriteItem[];
  guestbook: GuestbookEntry[];
  
  // Actions
  likePhoto: (id: string) => void;
  likeFamilyMember: (id: string) => void;
  addPhoto: (photo: Omit<Photo, 'id' | 'likes'>) => void;
  updatePhoto: (photo: Photo) => void;
  deletePhoto: (id: string) => void;
  
  addTrip: (trip: Omit<Trip, 'id'>) => void;
  updateTrip: (trip: Trip) => void;
  deleteTrip: (id: string) => void;

  addVideo: (video: Omit<VideoItem, 'id'>) => void;
  deleteVideo: (id: string) => void;

  toggleBucketListItem: (id: string) => void;
  addBucketListItem: (item: Omit<BucketListItem, 'id'>) => void;
  deleteBucketListItem: (id: string) => void;

  addGuestbookEntry: (entry: Omit<GuestbookEntry, 'id' | 'timestamp'>) => void;
  
  updateProfile: (updated: Partial<typeof initialProfile>) => void;
  
  // Admin & Data Management
  exportDataJSON: () => void;
  importDataJSON: (jsonString: string) => boolean;
  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('lj_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [stats, setStats] = useState<SiteStats>(() => {
    const saved = localStorage.getItem('lj_stats');
    return saved ? JSON.parse(saved) : initialStats;
  });

  const [photos, setPhotos] = useState<Photo[]>(() => {
    const saved = localStorage.getItem('lj_photos');
    return saved ? JSON.parse(saved) : initialPhotos;
  });

  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem('lj_trips');
    return saved ? JSON.parse(saved) : initialTrips;
  });

  const [visitedCountries, setVisitedCountries] = useState<VisitedCountry[]>(() => {
    const saved = localStorage.getItem('lj_countries');
    return saved ? JSON.parse(saved) : initialVisitedCountries;
  });

  const [family, setFamily] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('lj_family');
    return saved ? JSON.parse(saved) : initialFamily;
  });

  const [friends, setFriends] = useState<Friend[]>(() => {
    const saved = localStorage.getItem('lj_friends');
    return saved ? JSON.parse(saved) : initialFriends;
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(() => {
    const saved = localStorage.getItem('lj_timeline');
    return saved ? JSON.parse(saved) : initialTimelineEvents;
  });

  const [videos, setVideos] = useState<VideoItem[]>(() => {
    const saved = localStorage.getItem('lj_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [bucketList, setBucketList] = useState<BucketListItem[]>(() => {
    const saved = localStorage.getItem('lj_bucketlist');
    return saved ? JSON.parse(saved) : initialBucketList;
  });

  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    const saved = localStorage.getItem('lj_favorites');
    return saved ? JSON.parse(saved) : initialFavorites;
  });

  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>(() => {
    const saved = localStorage.getItem('lj_guestbook');
    return saved ? JSON.parse(saved) : initialGuestbook;
  });

  // Save changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('lj_profile', JSON.stringify(profile));
    localStorage.setItem('lj_stats', JSON.stringify(stats));
    localStorage.setItem('lj_photos', JSON.stringify(photos));
    localStorage.setItem('lj_trips', JSON.stringify(trips));
    localStorage.setItem('lj_countries', JSON.stringify(visitedCountries));
    localStorage.setItem('lj_family', JSON.stringify(family));
    localStorage.setItem('lj_friends', JSON.stringify(friends));
    localStorage.setItem('lj_timeline', JSON.stringify(timelineEvents));
    localStorage.setItem('lj_videos', JSON.stringify(videos));
    localStorage.setItem('lj_bucketlist', JSON.stringify(bucketList));
    localStorage.setItem('lj_favorites', JSON.stringify(favorites));
    localStorage.setItem('lj_guestbook', JSON.stringify(guestbook));
  }, [profile, stats, photos, trips, visitedCountries, family, friends, timelineEvents, videos, bucketList, favorites, guestbook]);

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#3B82F6', '#8B5CF6', '#F59E0B', '#EC4899'],
      });
    } catch {
      // ignore
    }
  };

  const likePhoto = (id: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
    fireConfetti();
  };

  const likeFamilyMember = (id: string) => {
    setFamily((prev) =>
      prev.map((f) => (f.id === id ? { ...f, likes: f.likes + 1 } : f))
    );
    fireConfetti();
  };

  const addPhoto = (photoData: Omit<Photo, 'id' | 'likes'>) => {
    const newPhoto: Photo = {
      ...photoData,
      id: 'photo_' + Date.now(),
      likes: 1,
    };
    setPhotos((prev) => [newPhoto, ...prev]);
    setStats((prev) => ({ ...prev, photosCaptured: prev.photosCaptured + 1 }));
    fireConfetti();
  };

  const updatePhoto = (photo: Photo) => {
    setPhotos((prev) => prev.map((p) => (p.id === photo.id ? photo : p)));
  };

  const deletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const addTrip = (tripData: Omit<Trip, 'id'>) => {
    const newTrip: Trip = {
      ...tripData,
      id: 'trip_' + Date.now(),
    };
    setTrips((prev) => [newTrip, ...prev]);
    fireConfetti();
  };

  const updateTrip = (trip: Trip) => {
    setTrips((prev) => prev.map((t) => (t.id === trip.id ? trip : t)));
  };

  const deleteTrip = (id: string) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  };

  const addVideo = (videoData: Omit<VideoItem, 'id'>) => {
    const newVideo: VideoItem = {
      ...videoData,
      id: 'vid_' + Date.now(),
    };
    setVideos((prev) => [newVideo, ...prev]);
    fireConfetti();
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
  };

  const toggleBucketListItem = (id: string) => {
    setBucketList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextCompleted = !item.completed;
          if (nextCompleted) {
            fireConfetti();
          }
          return {
            ...item,
            completed: nextCompleted,
            completedDate: nextCompleted ? new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : undefined,
          };
        }
        return item;
      })
    );
  };

  const addBucketListItem = (item: Omit<BucketListItem, 'id'>) => {
    const newItem: BucketListItem = {
      ...item,
      id: 'bucket_' + Date.now(),
    };
    setBucketList((prev) => [...prev, newItem]);
    fireConfetti();
  };

  const deleteBucketListItem = (id: string) => {
    setBucketList((prev) => prev.filter((b) => b.id !== id));
  };

  const addGuestbookEntry = (entry: Omit<GuestbookEntry, 'id' | 'timestamp'>) => {
    const newEntry: GuestbookEntry = {
      ...entry,
      id: 'guest_' + Date.now(),
      timestamp: 'Just now',
    };
    setGuestbook((prev) => [newEntry, ...prev]);
    fireConfetti();
  };

  const updateProfile = (updated: Partial<typeof initialProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const exportDataJSON = () => {
    const exportData = {
      profile,
      stats,
      photos,
      trips,
      visitedCountries,
      family,
      friends,
      timelineEvents,
      videos,
      bucketList,
      favorites,
      guestbook,
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(exportData, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `life_journey_backup_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.photos) setPhotos(parsed.photos);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.stats) setStats(parsed.stats);
      if (parsed.trips) setTrips(parsed.trips);
      if (parsed.visitedCountries) setVisitedCountries(parsed.visitedCountries);
      if (parsed.family) setFamily(parsed.family);
      if (parsed.friends) setFriends(parsed.friends);
      if (parsed.timelineEvents) setTimelineEvents(parsed.timelineEvents);
      if (parsed.videos) setVideos(parsed.videos);
      if (parsed.bucketList) setBucketList(parsed.bucketList);
      if (parsed.favorites) setFavorites(parsed.favorites);
      if (parsed.guestbook) setGuestbook(parsed.guestbook);
      fireConfetti();
      return true;
    } catch (err) {
      console.error('Failed to parse backup JSON:', err);
      return false;
    }
  };

  const resetToDefaults = () => {
    setProfile(initialProfile);
    setStats(initialStats);
    setPhotos(initialPhotos);
    setTrips(initialTrips);
    setVisitedCountries(initialVisitedCountries);
    setFamily(initialFamily);
    setFriends(initialFriends);
    setTimelineEvents(initialTimelineEvents);
    setVideos(initialVideos);
    setBucketList(initialBucketList);
    setFavorites(initialFavorites);
    setGuestbook(initialGuestbook);
    localStorage.clear();
    fireConfetti();
  };

  return (
    <DataContext.Provider
      value={{
        profile,
        stats,
        photos,
        trips,
        visitedCountries,
        family,
        friends,
        timelineEvents,
        videos,
        bucketList,
        favorites,
        guestbook,
        likePhoto,
        likeFamilyMember,
        addPhoto,
        updatePhoto,
        deletePhoto,
        addTrip,
        updateTrip,
        deleteTrip,
        addVideo,
        deleteVideo,
        toggleBucketListItem,
        addBucketListItem,
        deleteBucketListItem,
        addGuestbookEntry,
        updateProfile,
        exportDataJSON,
        importDataJSON,
        resetToDefaults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
