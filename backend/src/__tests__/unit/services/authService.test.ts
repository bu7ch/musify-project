import { AuthService } from '../../../services';
import { mockAuthData } from '../../fixtures/testData';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
  });

  describe('hashPassword', () => {
    it('doit hacher un mot de passe', async () => {
      const password = 'password123';
      const hashedPassword = await authService.hashPassword(password);

      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword.length).toBeGreaterThan(0);
    });

    it('doit produire des hash différents pour le même mot de passe', async () => {
      const password = 'password123';
      const hash1 = await authService.hashPassword(password);
      const hash2 = await authService.hashPassword(password);

      expect(hash1).not.toBe(hash2);
    });
  });

  describe('verifyPassword', () => {
    it('doit vérifier un mot de passe correct', async () => {
      const password = 'password123';
      const hashedPassword = await authService.hashPassword(password);

      const isValid = await authService.verifyPassword(password, hashedPassword);
      expect(isValid).toBe(true);
    });

    it('doit rejeter un mot de passe incorrect', async () => {
      const password = 'password123';
      const wrongPassword = 'wrongpassword';
      const hashedPassword = await authService.hashPassword(password);

      const isValid = await authService.verifyPassword(wrongPassword, hashedPassword);
      expect(isValid).toBe(false);
    });
  });

  describe('generateToken', () => {
    it('doit générer un token JWT valide', () => {
      const user = {
        id: 'user1',
        email: 'test@example.com',
        username: 'testuser'
      };

      const token = authService.generateToken(user);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // JWT a 3 parties
    });

    it('doit générer des tokens différents pour des utilisateurs différents', () => {
      const user1 = { id: 'user1', email: 'user1@test.com', username: 'user1' };
      const user2 = { id: 'user2', email: 'user2@test.com', username: 'user2' };

      const token1 = authService.generateToken(user1);
      const token2 = authService.generateToken(user2);

      expect(token1).not.toBe(token2);
    });
  });

  describe('verifyToken', () => {
    it('doit vérifier un token valide', () => {
      const user = {
        id: 'user1',
        email: 'test@example.com',
        username: 'testuser'
      };

      const token = authService.generateToken(user);
      const decoded = authService.verifyToken(token);

      expect(decoded).toMatchObject({
        id: user.id,
        email: user.email,
        username: user.username
      });
    });

    it('doit rejeter un token invalide', () => {
      const invalidToken = 'invalid.token.here';

      expect(() => {
        authService.verifyToken(invalidToken);
      }).toThrow();
    });
  });

  describe('register', () => {
    it('doit enregistrer un nouvel utilisateur', async () => {
      const result = await authService.register(mockAuthData.register);

      expect(result).toMatchObject({
        user: {
          email: mockAuthData.register.email,
          username: mockAuthData.register.username
        }
      });
      expect(result.user.id).toBeDefined();
      expect(result.user.password).toBeUndefined(); // Le mot de passe ne doit pas être retourné
      expect(result.token).toBeDefined();
    });
  });

  describe('login', () => {
    it('doit connecter un utilisateur avec des identifiants corrects', async () => {
      const result = await authService.login(mockAuthData.login);

      expect(result).toMatchObject({
        user: {
          email: mockAuthData.login.email,
          username: 'testuser'
        }
      });
      expect(result.user.password).toBeUndefined();
      expect(result.token).toBeDefined();
    });

    it('doit rejeter un utilisateur avec des identifiants incorrects', async () => {
      const wrongCredentials = {
        email: 'wrong@example.com',
        password: 'wrongpassword'
      };

      await expect(authService.login(wrongCredentials)).rejects.toThrow('Email ou mot de passe incorrect');
    });
  });
});
