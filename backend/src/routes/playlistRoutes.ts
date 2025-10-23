import { Router } from 'express';
import { PlaylistController } from '../controllers';

const router: Router = Router();
const playlistController = new PlaylistController();

/**
 * Routes pour les playlists
 */

// GET /api/playlists - Récupère toutes les playlists
router.get('/', (req, res) => playlistController.getAllPlaylists(req, res));

// GET /api/playlists/:id - Récupère une playlist par ID
router.get('/:id', (req, res) => playlistController.getPlaylistById(req, res));

// POST /api/playlists - Crée une nouvelle playlist
router.post('/', (req, res) => playlistController.createPlaylist(req, res));

// PUT /api/playlists/:id - Met à jour une playlist
router.put('/:id', (req, res) => playlistController.updatePlaylist(req, res));

// DELETE /api/playlists/:id - Supprime une playlist
router.delete('/:id', (req, res) => playlistController.deletePlaylist(req, res));

export default router;
