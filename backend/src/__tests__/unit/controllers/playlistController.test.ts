import { Request, Response } from 'express';
import { PlaylistController } from '../../../controllers';
import { mockPlaylists } from '../../fixtures/testData';

// Mock du service
jest.mock('../../../services', () => ({
  PlaylistService: jest.fn().mockImplementation(() => ({
    getAllPlaylists: jest.fn(),
    getPlaylistById: jest.fn(),
    createPlaylist: jest.fn(),
    updatePlaylist: jest.fn(),
    deletePlaylist: jest.fn()
  }))
}));

describe('PlaylistController', () => {
  let playlistController: PlaylistController;
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockPlaylistService: any;

  beforeEach(() => {
    playlistController = new PlaylistController();
    mockPlaylistService = (playlistController as any).playlistService;

    mockReq = {
      query: { page: '1', limit: '20' },
      params: { id: '1' },
      body: { title: 'Test Playlist', description: 'Test Description' }
    };

    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('getAllPlaylists', () => {
    it('doit retourner les playlists avec pagination', async () => {
      mockPlaylistService.getAllPlaylists.mockResolvedValue(mockPlaylists);

      await playlistController.getAllPlaylists(mockReq as Request, mockRes as Response);

      expect(mockPlaylistService.getAllPlaylists).toHaveBeenCalled();
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          data: mockPlaylists,
          pagination: {
            page: 1,
            limit: 20,
            total: mockPlaylists.length,
            totalPages: 1,
            hasNext: false,
            hasPrev: false
          }
        }
      });
    });

    it('doit gérer les erreurs du service', async () => {
      mockPlaylistService.getAllPlaylists.mockRejectedValue(new Error('Service error'));

      await playlistController.getAllPlaylists(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Erreur lors de la récupération des playlists'
      });
    });
  });

  describe('getPlaylistById', () => {
    it('doit retourner une playlist existante', async () => {
      const playlist = mockPlaylists[0];
      mockPlaylistService.getPlaylistById.mockResolvedValue(playlist);

      await playlistController.getPlaylistById(mockReq as Request, mockRes as Response);

      expect(mockPlaylistService.getPlaylistById).toHaveBeenCalledWith('1');
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: playlist
      });
    });

    it('doit retourner 404 pour une playlist inexistante', async () => {
      mockPlaylistService.getPlaylistById.mockResolvedValue(null);

      await playlistController.getPlaylistById(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Playlist non trouvée'
      });
    });

    it('doit gérer les erreurs lors de la récupération d\'une playlist par ID', async () => {
      mockPlaylistService.getPlaylistById.mockRejectedValue(new Error('Service error'));

      await playlistController.getPlaylistById(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Erreur lors de la récupération de la playlist'
      });
    });
  });

  describe('createPlaylist', () => {
    it('doit créer une nouvelle playlist', async () => {
      const newPlaylist = { ...mockPlaylists[0], id: 'new-id' };
      mockPlaylistService.createPlaylist.mockResolvedValue(newPlaylist);

      await playlistController.createPlaylist(mockReq as Request, mockRes as Response);

      expect(mockPlaylistService.createPlaylist).toHaveBeenCalledWith(mockReq.body);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: newPlaylist
      });
    });

    it('doit gérer les erreurs lors de la création d\'une playlist', async () => {
      mockPlaylistService.createPlaylist.mockRejectedValue(new Error('Service error'));

      await playlistController.createPlaylist(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Erreur lors de la création de la playlist'
      });
    });
  });

  describe('updatePlaylist', () => {
    it('doit mettre à jour une playlist existante', async () => {
      const updatedPlaylist = { ...mockPlaylists[0], title: 'Updated Title' };
      mockPlaylistService.updatePlaylist.mockResolvedValue(updatedPlaylist);

      await playlistController.updatePlaylist(mockReq as Request, mockRes as Response);

      expect(mockPlaylistService.updatePlaylist).toHaveBeenCalledWith('1', mockReq.body);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: updatedPlaylist
      });
    });

    it('doit retourner 404 pour une playlist inexistante', async () => {
      mockPlaylistService.updatePlaylist.mockResolvedValue(null);

      await playlistController.updatePlaylist(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Playlist non trouvée'
      });
    });

    it('doit gérer les erreurs lors de la mise à jour d\'une playlist', async () => {
      mockPlaylistService.updatePlaylist.mockRejectedValue(new Error('Service error'));

      await playlistController.updatePlaylist(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Erreur lors de la mise à jour de la playlist'
      });
    });
  });

  describe('deletePlaylist', () => {
    it('doit supprimer une playlist existante', async () => {
      mockPlaylistService.deletePlaylist.mockResolvedValue(true);

      await playlistController.deletePlaylist(mockReq as Request, mockRes as Response);

      expect(mockPlaylistService.deletePlaylist).toHaveBeenCalledWith('1');
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: { message: 'Playlist supprimée avec succès' }
      });
    });

    it('doit retourner 404 pour une playlist inexistante', async () => {
      mockPlaylistService.deletePlaylist.mockResolvedValue(false);

      await playlistController.deletePlaylist(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Playlist non trouvée'
      });
    });

    it('doit gérer les erreurs lors de la suppression d\'une playlist', async () => {
      mockPlaylistService.deletePlaylist.mockRejectedValue(new Error('Service error'));

      await playlistController.deletePlaylist(mockReq as Request, mockRes as Response);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        error: 'Erreur lors de la suppression de la playlist'
      });
    });
  });
});
