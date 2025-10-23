import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

/**
 * Interface pour les données d'utilisateur
 */
export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  createdAt: Date;
}

/**
 * Interface pour les données de connexion
 */
export interface LoginData {
  email: string;
  password: string;
}

/**
 * Interface pour les données d'inscription
 */
export interface RegisterData {
  email: string;
  password: string;
  username: string;
}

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
   * Vérifie un mot de passe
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
  verifyToken(token: string): any {
    return jwt.verify(token, this.jwtSecret);
  }

  /**
   * Inscription d'un nouvel utilisateur
   */
  async register(data: RegisterData): Promise<{ user: Omit<User, 'password'>; token: string }> {
    // TODO: Implémenter la logique de création en DB
    const hashedPassword = await this.hashPassword(data.password);
    
    const user: User = {
      id: crypto.randomUUID(),
      email: data.email,
      username: data.username,
      password: hashedPassword,
      createdAt: new Date()
    };

    const token = this.generateToken(user);
    const { password, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, token };
  }

  /**
   * Connexion d'un utilisateur
   */
  async login(data: LoginData): Promise<{ user: Omit<User, 'password'>; token: string }> {
    // TODO: Implémenter la logique de récupération depuis la DB
    // Pour l'instant, simulation avec un utilisateur fictif
    const mockUser: User = {
      id: '1',
      email: data.email,
      username: 'testuser',
      password: await this.hashPassword('password123'),
      createdAt: new Date()
    };

    const isValidPassword = await this.verifyPassword(data.password, mockUser.password);
    
    if (!isValidPassword) {
      throw new Error('Email ou mot de passe incorrect');
    }

    const token = this.generateToken(mockUser);
    const { password, ...userWithoutPassword } = mockUser;

    return { user: userWithoutPassword, token };
  }
}
