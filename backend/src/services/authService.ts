import { prisma } from '../config/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createError } from '../middleware/errorHandler';

/**
 * Service d'authentification
 */
export class AuthService {
  private jwtSecret: string;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || 'your-secret-key';
  }

  /**
   * Hache un mot de passe
   */
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Compare un mot de passe avec son hash
   */
  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  /**
   * Génère un token JWT
   */
  generateToken(user: { id: string; email: string; username: string }): string {
    return jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      this.jwtSecret,
      { expiresIn: '7d' }
    );
  }

  /**
   * Vérifie un token JWT
   */
  verifyToken(token: string): { id: string; email: string; username: string } | null {
    try {
      const decoded = jwt.verify(token, this.jwtSecret);
      return decoded as { id: string; email: string; username: string };
    } catch (error) {
      return null;
    }
  }

  /**
   * Enregistre un nouvel utilisateur
   */
  async register(username: string, email: string, passwordPlain: string) {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username }
        ]
      }
    });

    if (existingUser) {
      throw createError('Cet email ou nom d\'utilisateur est déjà utilisé', 409);
    }

    // Hacher le mot de passe
    const hashedPassword = await this.hashPassword(passwordPlain);

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true
        // password n'est pas sélectionné (sécurité)
      }
    });

    return user;
  }

  /**
   * Connecte un utilisateur
   */
  async login(email: string, passwordPlain: string) {
    // Trouver l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      throw createError('Email ou mot de passe invalide', 401);
    }

    // Vérifier le mot de passe
    const isPasswordValid = await this.verifyPassword(passwordPlain, user.password);
    if (!isPasswordValid) {
      throw createError('Email ou mot de passe invalide', 401);
    }

    // Générer le token
    const token = this.generateToken(user);

    // Retourner l'utilisateur sans le mot de passe
    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  /**
   * Récupère un utilisateur par son ID
   */
  async getUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }
}