import { Router } from 'express';
import { SongController } from '../controllers';

const router: Router = Router();
const songController = new SongController();

/**
 * Routes pour les chansons
 */

// GET /api/songs - Récupère toutes les chansons
router.get('/', (req, res) => songController.getAllSongs(req, res));

// GET /api/songs/search - Recherche des chansons
router.get('/search', (req, res) => songController.searchSongs(req, res));

// GET /api/songs/:id - Récupère une chanson par ID
router.get('/:id', (req, res) => songController.getSongById(req, res));

export default router;
