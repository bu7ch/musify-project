import { Request, Response } from 'express';
import { ok, fail } from '../utils';

/**
 * Controller pour la gestion des chansons
 */
export class SongController {
  /**
   * Récupère toutes les chansons
   */
  async getAllSongs(_req: Request, res: Response): Promise<void> {
    try {
      // TODO: Implémenter la logique de récupération depuis la DB
      const songs: any[] = [];
      ok(res, songs);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la récupération des chansons');
    }
  }

  /**
   * Récupère une chanson par son ID
   */
  async getSongById(req: Request, res: Response): Promise<void> {
    try {
      const { id: _id } = req.params;
      // TODO: Implémenter la logique de récupération depuis la DB
      const song = null;
      
      if (!song) {
        fail(res, 404, 'Chanson non trouvée');
        return;
      }
      
      ok(res, song);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la récupération de la chanson');
    }
  }

  /**
   * Recherche des chansons
   */
  async searchSongs(req: Request, res: Response): Promise<void> {
    try {
      const { q: _q } = req.query;
      // TODO: Implémenter la logique de recherche
      const results: any[] = [];
      ok(res, results);
    } catch (error) {
      fail(res, 500, 'Erreur lors de la recherche des chansons');
    }
  }
}
