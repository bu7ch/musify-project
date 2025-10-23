import { Request, Response } from 'express';
import { SongController } from '../../../controllers';

describe('SongController', () => {
  let songController: SongController;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;

  beforeEach(() => {
    songController = new SongController();
    mockReq = {
      params: { id: 'song1' },
      query: { q: 'rock' }
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('getAllSongs', () => {
    it('doit retourner un tableau vide', async () => {
      await songController.getAllSongs(mockReq as Request, mockRes as Response);

      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: []
      });
    });
  });

  describe('getSongById', () => {
    it('doit retourner 404 pour une chanson inexistante', async () => {
      await songController.getSongById(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Chanson non trouvée'
      });
    });
  });

  describe('searchSongs', () => {
    it('doit retourner un tableau vide pour la recherche', async () => {
      await songController.searchSongs(mockReq as Request, mockRes as Response);

      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: []
      });
    });
  });
});
