import { Router } from 'express';
import { PlaylistController } from '../controllers';
import { validate, playlistSchemas } from '../middleware/validation';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router: Router = Router();
const playlistController = new PlaylistController();

/**
 * Routes pour les playlists
 */

// GET /api/playlists - Récupère toutes les playlists avec pagination
router.get('/', 
  validate(playlistSchemas.query, 'query'),
  optionalAuth,
  (req, res) => playlistController.getAllPlaylists(req, res)
);

// GET /api/playlists/:id - Récupère une playlist par ID
router.get('/:id', 
  optionalAuth,
  (req, res) => playlistController.getPlaylistById(req, res)
);

// POST /api/playlists - Crée une nouvelle playlist (authentifié)
router.post('/', 
  authenticateToken,
  validate(playlistSchemas.create),
  (req, res) => playlistController.createPlaylist(req, res)
);

// PUT /api/playlists/:id - Met à jour une playlist (authentifié)
router.put('/:id', 
  authenticateToken,
  validate(playlistSchemas.update),
  (req, res) => playlistController.updatePlaylist(req, res)
);

// DELETE /api/playlists/:id - Supprime une playlist (authentifié)
router.delete('/:id', 
  authenticateToken,
  (req, res) => playlistController.deletePlaylist(req, res)
);

export default router;
