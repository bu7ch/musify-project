import request from 'supertest';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import apiRoutes from '../../routes/apiRoutes';
import { errorHandler } from '../../middleware';

// Créer une instance d'Express pour les tests
const createTestApp = () => {
  const app = express();
  
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  
  app.use('/api', apiRoutes);
  app.use(errorHandler);
  
  return app;
};

describe('Auth E2E Tests', () => {
  let app: express.Application;
  let authToken: string;

  beforeAll(() => {
    app = createTestApp();
  });

  describe('POST /api/auth/register', () => {
    it('doit enregistrer un nouvel utilisateur avec des données valides', async () => {
      const userData = {
        email: 'newuser@example.com',
        password: 'password123',
        username: 'newuser'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toMatchObject({
        email: userData.email,
        username: userData.username
      });
      expect(response.body.data.user.password).toBeUndefined();
      expect(response.body.data.token).toBeDefined();
      expect(response.body.message).toBe('Utilisateur créé avec succès');

      // Sauvegarder le token pour les tests suivants
      authToken = response.body.data.token;
    });

    it('doit rejeter l\'inscription avec des données invalides', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: '123',
        username: 'a'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });

    it('doit rejeter l\'inscription avec des données manquantes', async () => {
      const incompleteData = {
        email: 'test@example.com'
        // password et username manquants
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(incompleteData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });
  });

  describe('POST /api/auth/login', () => {
    it('doit connecter un utilisateur avec des identifiants corrects', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toMatchObject({
        email: loginData.email,
        username: 'testuser'
      });
      expect(response.body.data.user.password).toBeUndefined();
      expect(response.body.data.token).toBeDefined();
    });

    it('doit rejeter la connexion avec des identifiants incorrects', async () => {
      const wrongCredentials = {
        email: 'wrong@example.com',
        password: 'wrongpassword'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(wrongCredentials)
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Email ou mot de passe incorrect');
    });

    it('doit rejeter la connexion avec des données invalides', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: '123'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });
  });

  describe('GET /api/auth/profile', () => {
    it('doit retourner le profil avec un token valide', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toBeDefined();
      expect(response.body.data.user.email).toBeDefined();
      expect(response.body.data.user.username).toBeDefined();
    });

    it('doit rejeter l\'accès sans token', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token d\'accès requis');
    });

    it('doit rejeter l\'accès avec un token invalide', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', 'Bearer invalid-token')
        .expect(403);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token invalide');
    });

    it('doit rejeter l\'accès avec un token mal formaté', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', 'InvalidFormat')
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token d\'accès requis');
    });
  });
});
