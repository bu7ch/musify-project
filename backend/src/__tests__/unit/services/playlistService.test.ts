import { PlaylistService } from '../../../services';
import { mockPlaylists } from '../../fixtures/testData';

describe('PlaylistService', () => {
  let playlistService: PlaylistService;

  beforeEach(() => {
    playlistService = new PlaylistService();
  });

  describe('getAllPlaylists', () => {
    it('doit retourner un tableau vide par défaut', async () => {
      const result = await playlistService.getAllPlaylists();
      expect(result).toEqual([]);
    });
  });

  describe('getPlaylistById', () => {
    it('doit retourner null pour un ID inexistant', async () => {
      const result = await playlistService.getPlaylistById('inexistant');
      expect(result).toBeNull();
    });
  });

  describe('createPlaylist', () => {
    it('doit créer une nouvelle playlist avec un ID généré', async () => {
      const playlistData = {
        title: 'Nouvelle Playlist',
        description: 'Description',
        songs: [],
        coverUrl: 'https://example.com/cover.jpg'
      };

      const result = await playlistService.createPlaylist(playlistData);

      expect(result).toMatchObject({
        title: playlistData.title,
        description: playlistData.description,
        songs: playlistData.songs,
        coverUrl: playlistData.coverUrl
      });
      expect(result.id).toBeDefined();
      expect(typeof result.id).toBe('string');
    });

    it('doit créer une playlist avec des chansons', async () => {
      const playlistData = {
        title: 'Playlist avec chansons',
        description: 'Description',
        songs: ['song1', 'song2'],
        coverUrl: 'https://example.com/cover.jpg'
      };

      const result = await playlistService.createPlaylist(playlistData);

      expect(result.songs).toEqual(['song1', 'song2']);
    });
  });

  describe('updatePlaylist', () => {
    it('doit retourner null pour un ID inexistant', async () => {
      const result = await playlistService.updatePlaylist('inexistant', { title: 'Nouveau titre' });
      expect(result).toBeNull();
    });
  });

  describe('deletePlaylist', () => {
    it('doit retourner false pour un ID inexistant', async () => {
      const result = await playlistService.deletePlaylist('inexistant');
      expect(result).toBe(false);
    });
  });
});
