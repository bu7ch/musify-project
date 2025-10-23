import { Playlist } from '../types/shared';

/**
 * Service pour la gestion des playlists
 */
export class PlaylistService {
  private playlists: Map<string, Playlist> = new Map();

  /**
   * Récupère toutes les playlists
   */
  async getAllPlaylists(): Promise<Playlist[]> {
    return Array.from(this.playlists.values());
  }

  /**
   * Récupère une playlist par son ID
   */
  async getPlaylistById(id: string): Promise<Playlist | null> {
    return this.playlists.get(id) || null;
  }

  /**
   * Crée une nouvelle playlist
   */
  async createPlaylist(playlist: Omit<Playlist, 'id'>): Promise<Playlist> {
    const newPlaylist: Playlist = {
      ...playlist,
      id: crypto.randomUUID(),
    };
    this.playlists.set(newPlaylist.id, newPlaylist);
    return newPlaylist;
  }

  /**
   * Met à jour une playlist existante
   */
  async updatePlaylist(id: string, updates: Partial<Playlist>): Promise<Playlist | null> {
    const existingPlaylist = this.playlists.get(id);
    if (!existingPlaylist) {
      return null;
    }
    
    const updatedPlaylist = { ...existingPlaylist, ...updates };
    this.playlists.set(id, updatedPlaylist);
    return updatedPlaylist;
  }

  /**
   * Supprime une playlist
   */
  async deletePlaylist(id: string): Promise<boolean> {
    return this.playlists.delete(id);
  }
}
