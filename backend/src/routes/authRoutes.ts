import { Router } from 'express';
import { AuthController } from '../controllers';
import { validate, authSchemas } from '../middleware/validation';
import { authenticateToken } from '../middleware/auth';

const router: Router = Router();
const authController = new AuthController();

/**
 * Routes d'authentification
 */

// POST /api/auth/register - Inscription
router.post('/register', 
  validate(authSchemas.register),
  authController.register
);

// POST /api/auth/login - Connexion
router.post('/login', 
  validate(authSchemas.login),
  authController.login
);

// GET /api/auth/profile - Profil utilisateur (authentifié)
router.get('/profile', 
  authenticateToken,
  authController.getProfile
);

export default router;
