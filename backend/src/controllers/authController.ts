import { Request, Response } from 'express';
import { AuthService } from '../services';
import { ok } from '../utils';
import { asyncHandler } from '../middleware/errorHandler';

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
    const { user, token } = await this.authService.register(req.body);
    
    res.status(201).json({
      success: true,
      data: { user, token },
      message: 'Utilisateur créé avec succès'
    });
  });

  /**
   * Connexion d'un utilisateur
   */
  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { user, token } = await this.authService.login(req.body);
    
    ok(res, { user, token });
  });

  /**
   * Récupère le profil de l'utilisateur connecté
   */
  getProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    // L'utilisateur est disponible via req.user grâce au middleware authenticateToken
    const user = (req as any).user;
    ok(res, { user });
  });
}
