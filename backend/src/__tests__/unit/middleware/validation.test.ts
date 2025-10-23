import { Request, Response, NextFunction } from 'express';
import { validate, playlistSchemas, authSchemas } from '../../../middleware/validation';

describe('Validation Middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {
      body: {},
      query: {},
      params: {}
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
  });

  describe('validate middleware', () => {
    it('doit valider des données correctes pour la création de playlist', () => {
      mockReq.body = {
        title: 'Ma Playlist',
        description: 'Description',
        coverUrl: 'https://example.com/cover.jpg',
        songs: ['song1', 'song2']
      };

      const middleware = validate(playlistSchemas.create);
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockReq.body).toEqual(mockReq.body);
    });

    it('doit rejeter des données invalides pour la création de playlist', () => {
      mockReq.body = {
        title: '', // Titre vide
        description: 'A'.repeat(501), // Description trop longue
        coverUrl: 'invalid-url' // URL invalide
      };

      const middleware = validate(playlistSchemas.create);
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: expect.stringContaining('Validation échouée')
      }));
    });

    it('doit valider des données correctes pour l\'inscription', () => {
      mockReq.body = {
        email: 'test@example.com',
        password: 'password123',
        username: 'testuser'
      };

      const middleware = validate(authSchemas.register);
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
    });

    it('doit rejeter des données invalides pour l\'inscription', () => {
      mockReq.body = {
        email: 'invalid-email',
        password: '123', // Trop court
        username: 'a' // Trop court
      };

      const middleware = validate(authSchemas.register);
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: expect.stringContaining('Validation échouée')
      }));
    });

    it('doit valider les paramètres de requête pour la pagination', () => {
      mockReq.query = {
        page: '2',
        limit: '10',
        search: 'test'
      };

      const middleware = validate(playlistSchemas.query, 'query');
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockReq.query).toEqual({
        page: 2,
        limit: 10,
        search: 'test'
      });
    });

    it('doit rejeter des paramètres de requête invalides', () => {
      mockReq.query = {
        page: 'invalid',
        limit: 'abc'
      };

      const middleware = validate(playlistSchemas.query, 'query');
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: expect.stringContaining('Validation échouée')
      }));
    });

    it('doit appliquer les valeurs par défaut pour la pagination', () => {
      mockReq.query = {};

      const middleware = validate(playlistSchemas.query, 'query');
      middleware(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockReq.query).toEqual({
        page: 1,
        limit: 20
      });
    });
  });
});
