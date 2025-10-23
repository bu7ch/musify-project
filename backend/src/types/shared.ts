// Types partagés copiés temporairement pour éviter les problèmes de compilation
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // seconds
  coverUrl: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  songs: Song[];
  coverUrl: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  audioQuality: 'low' | 'medium' | 'high';
  dynamicAccentColor: boolean;
  animations: boolean;
}
