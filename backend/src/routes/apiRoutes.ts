import { Router } from 'express';
import { playlistRoutes, songRoutes } from './index';

const router: Router = Router();

/**
 * Routes API principales
 */

// Routes des playlists
router.use('/playlists', playlistRoutes);

// Routes des chansons
router.use('/songs', songRoutes);

export default router;
