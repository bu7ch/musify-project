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

describe('Playlists E2E Tests', () => {
  let app: express.Application;
  let authToken: string;

  beforeAll(async () => {
    app = createTestApp();
    
    // Créer un utilisateur et obtenir un token pour les tests
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'playlistuser@example.com',
        password: 'password123',
        username: 'playlistuser'
      });
    
    authToken = registerResponse.body.data.token;
  });

  describe('GET /api/playlists', () => {
    it('doit retourner les playlists avec pagination par défaut', async () => {
      const response = await request(app)
        .get('/api/playlists')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('pagination');
      expect(response.body.data.pagination).toMatchObject({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
      });
    });

    it('doit retourner les playlists avec pagination personnalisée', async () => {
      const response = await request(app)
        .get('/api/playlists?page=2&limit=5')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.pagination).toMatchObject({
        page: 2,
        limit: 5,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: true
      });
    });

    it('doit valider les paramètres de pagination', async () => {
      const response = await request(app)
        .get('/api/playlists?page=invalid&limit=abc')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });

    it('doit accepter les paramètres de recherche', async () => {
      const response = await request(app)
        .get('/api/playlists?search=test&page=1&limit=10')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.pagination).toMatchObject({
        page: 1,
        limit: 10
      });
    });
  });

  describe('GET /api/playlists/:id', () => {
    it('doit retourner 404 pour une playlist inexistante', async () => {
      const response = await request(app)
        .get('/api/playlists/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Playlist non trouvée');
    });
  });

  describe('POST /api/playlists', () => {
    it('doit créer une playlist avec authentification', async () => {
      const playlistData = {
        title: 'Ma Playlist Test',
        description: 'Description de test',
        coverUrl: 'https://example.com/cover.jpg'
      };

      const response = await request(app)
        .post('/api/playlists')
        .set('Authorization', `Bearer ${authToken}`)
        .send(playlistData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        title: playlistData.title,
        description: playlistData.description,
        coverUrl: playlistData.coverUrl,
        songs: []
      });
      expect(response.body.data.id).toBeDefined();
    });

    it('doit rejeter la création sans authentification', async () => {
      const playlistData = {
        title: 'Playlist sans auth',
        description: 'Description'
      };

      const response = await request(app)
        .post('/api/playlists')
        .send(playlistData)
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token d\'accès requis');
    });

    it('doit valider les données de la playlist', async () => {
      const invalidData = {
        title: '', // Titre vide
        description: 'A'.repeat(501), // Description trop longue
        coverUrl: 'invalid-url' // URL invalide
      };

      const response = await request(app)
        .post('/api/playlists')
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });

    it('doit créer une playlist avec des chansons', async () => {
      const playlistData = {
        title: 'Playlist avec chansons',
        description: 'Description',
        songs: ['song1', 'song2', 'song3']
      };

      const response = await request(app)
        .post('/api/playlists')
        .set('Authorization', `Bearer ${authToken}`)
        .send(playlistData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.songs).toEqual(['song1', 'song2', 'song3']);
    });
  });

  describe('PUT /api/playlists/:id', () => {
    let playlistId: string;

    beforeEach(async () => {
      // Créer une playlist pour les tests de mise à jour
      const createResponse = await request(app)
        .post('/api/playlists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Playlist à modifier',
          description: 'Description originale'
        });
      
      playlistId = createResponse.body.data.id;
    });

    it('doit mettre à jour une playlist existante', async () => {
      const updateData = {
        title: 'Titre modifié',
        description: 'Description modifiée'
      };

      const response = await request(app)
        .put(`/api/playlists/${playlistId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject(updateData);
    });

    it('doit rejeter la mise à jour sans authentification', async () => {
      const updateData = { title: 'Nouveau titre' };

      const response = await request(app)
        .put(`/api/playlists/${playlistId}`)
        .send(updateData)
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token d\'accès requis');
    });

    it('doit valider les données de mise à jour', async () => {
      const invalidData = {
        title: 'A'.repeat(101), // Titre trop long
        coverUrl: 'invalid-url'
      };

      const response = await request(app)
        .put(`/api/playlists/${playlistId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Validation échouée');
    });
  });

  describe('DELETE /api/playlists/:id', () => {
    let playlistId: string;

    beforeEach(async () => {
      // Créer une playlist pour les tests de suppression
      const createResponse = await request(app)
        .post('/api/playlists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Playlist à supprimer',
          description: 'Description'
        });
      
      playlistId = createResponse.body.data.id;
    });

    it('doit supprimer une playlist existante', async () => {
      const response = await request(app)
        .delete(`/api/playlists/${playlistId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toBe('Playlist supprimée avec succès');
    });

    it('doit rejeter la suppression sans authentification', async () => {
      const response = await request(app)
        .delete(`/api/playlists/${playlistId}`)
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Token d\'accès requis');
    });

    it('doit retourner 404 pour une playlist inexistante', async () => {
      const response = await request(app)
        .delete('/api/playlists/nonexistent')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Playlist non trouvée');
    });
  });
});
