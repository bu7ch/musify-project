import { Request, Response, NextFunction } from 'express';
import { authenticateToken, optionalAuth } from '../../../middleware/auth';
import { createError } from '../../../middleware/errorHandler';

// Mock JWT
jest.mock('jsonwebtoken', () => ({
  verify: jest.fn()
}));

describe('Auth Middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {
      headers: {}
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
  });

  describe('authenticateToken', () => {
    it('doit rejeter les requêtes sans token', () => {
      authenticateToken(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Token d\'accès requis',
        statusCode: 401
      }));
    });

    it('doit rejeter les requêtes avec un header Authorization mal formaté', () => {
      mockReq.headers = {
        authorization: 'InvalidFormat'
      };

      authenticateToken(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Token d\'accès requis',
        statusCode: 401
      }));
    });

    it('doit rejeter les requêtes avec un token invalide', () => {
      mockReq.headers = {
        authorization: 'Bearer invalid-token'
      };

      const jwt = require('jsonwebtoken');
      jwt.verify.mockImplementation((token: string, secret: string, callback: Function) => {
        callback(new Error('Invalid token'), null);
      });

      authenticateToken(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Token invalide',
        statusCode: 403
      }));
    });

    it('doit accepter les requêtes avec un token valide', () => {
      mockReq.headers = {
        authorization: 'Bearer valid-token'
      };

      const mockUser = {
        id: 'user1',
        email: 'test@example.com',
        username: 'testuser'
      };

      const jwt = require('jsonwebtoken');
      jwt.verify.mockImplementation((token: string, secret: string, callback: Function) => {
        callback(null, mockUser);
      });

      authenticateToken(mockReq as Request, mockRes as Response, mockNext);

      expect((mockReq as any).user).toEqual(mockUser);
      expect(mockNext).toHaveBeenCalledWith();
    });
  });

  describe('optionalAuth', () => {
    it('doit continuer sans token', () => {
      optionalAuth(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith();
      expect((mockReq as any).user).toBeUndefined();
    });

    it('doit continuer avec un token invalide', () => {
      mockReq.headers = {
        authorization: 'Bearer invalid-token'
      };

      const jwt = require('jsonwebtoken');
      jwt.verify.mockImplementation((token: string, secret: string, callback: Function) => {
        callback(new Error('Invalid token'), null);
      });

      optionalAuth(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith();
      expect((mockReq as any).user).toBeUndefined();
    });

    it('doit définir l\'utilisateur avec un token valide', () => {
      mockReq.headers = {
        authorization: 'Bearer valid-token'
      };

      const mockUser = {
        id: 'user1',
        email: 'test@example.com',
        username: 'testuser'
      };

      const jwt = require('jsonwebtoken');
      jwt.verify.mockImplementation((token: string, secret: string, callback: Function) => {
        callback(null, mockUser);
      });

      optionalAuth(mockReq as Request, mockRes as Response, mockNext);

      expect((mockReq as any).user).toEqual(mockUser);
      expect(mockNext).toHaveBeenCalledWith();
    });
  });
});
