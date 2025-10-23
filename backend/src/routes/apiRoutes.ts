import { Router } from 'express';
import { playlistRoutes, songRoutes, authRoutes } from './index';

const router: Router = Router();

/**
 * Routes API principales
 */

// Routes d'authentification
router.use('/auth', authRoutes);

// Routes des playlists
router.use('/playlists', playlistRoutes);

// Routes des chansons
router.use('/songs', songRoutes);

export default router;
