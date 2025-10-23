import { Request, Response } from 'express';
import { PlaylistService } from '../services';
import { ok, fail } from '../utils';

/**
 * Controller pour la gestion des playlists
 */
export class PlaylistController {
  private playlistService: PlaylistService;

  constructor() {
    this.playlistService = new PlaylistService();
  }

  /**
   * Récupère toutes les playlists
   */
  async getAllPlaylists(_req: Request, res: Response): Promise<void> {
    try {
      const playlists = await this.playlistService.getAllPlaylists();
      ok(res, playlists);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la récupération des playlists');
    }
  }

  /**
   * Récupère une playlist par son ID
   */
  async getPlaylistById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const playlist = await this.playlistService.getPlaylistById(id);
      
      if (!playlist) {
        fail(res, 404, 'Playlist non trouvée');
        return;
      }
      
      ok(res, playlist);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la récupération de la playlist');
    }
  }

  /**
   * Crée une nouvelle playlist
   */
  async createPlaylist(req: Request, res: Response): Promise<void> {
    try {
      const playlistData = req.body;
      const newPlaylist = await this.playlistService.createPlaylist(playlistData);
      ok(res, newPlaylist);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la création de la playlist');
    }
  }

  /**
   * Met à jour une playlist existante
   */
  async updatePlaylist(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedPlaylist = await this.playlistService.updatePlaylist(id, updates);
      
      if (!updatedPlaylist) {
        fail(res, 404, 'Playlist non trouvée');
        return;
      }
      
      ok(res, updatedPlaylist);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la mise à jour de la playlist');
    }
  }

  /**
   * Supprime une playlist
   */
  async deletePlaylist(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await this.playlistService.deletePlaylist(id);
      
      if (!deleted) {
        fail(res, 404, 'Playlist non trouvée');
        return;
      }
      
      ok(res, { message: 'Playlist supprimée avec succès' });
    } catch (error) {
      fail(res, 500, 'Erreur lors de la suppression de la playlist');
    }
  }
}
