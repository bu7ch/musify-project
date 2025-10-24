import { Request, Response } from 'express';
import { AuthService } from '../services';
import { ok } from '../utils';
import { asyncHandler } from '../middleware/errorHandler';
import { AuthenticatedRequest } from '../middleware/auth';

/**
 * Controller pour l'authentification
 */
export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Inscription d'un nouvel utilisateur
   */
  register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { username, email, password } = req.body;
    const user = await this.authService.register(username, email, password);
    const token = this.authService.generateToken(user);
    ok(res, { user, token });
  });

  /**
   * Connexion d'un utilisateur
   */
  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    const { user, token } = await this.authService.login(email, password);
    ok(res, { user, token });
  });

  /**
   * Récupère le profil de l'utilisateur connecté
   */
  profile = asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    // L'utilisateur est déjà attaché à req.user par le middleware d'authentification
    ok(res, { user: req.user });
  });
}
