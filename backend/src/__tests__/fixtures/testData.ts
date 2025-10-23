import { Playlist, Song } from '../../types/shared';

/**
 * Données de test pour les playlists
 */
export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    title: 'Playlist Test 1',
    description: 'Description de test',
    songs: [],
    coverUrl: 'https://example.com/cover1.jpg'
  },
  {
    id: '2',
    title: 'Playlist Test 2',
    description: 'Autre description',
    songs: [],
    coverUrl: 'https://example.com/cover2.jpg'
  },
  {
    id: '3',
    title: 'Playlist Test 3',
    description: 'Troisième playlist',
    songs: [],
    coverUrl: 'https://example.com/cover3.jpg'
  }
];

/**
 * Données de test pour les chansons
 */
export const mockSongs: Song[] = [
  {
    id: 'song1',
    title: 'Chanson Test 1',
    artist: 'Artiste Test',
    album: 'Album Test',
    duration: 180,
    coverUrl: 'https://example.com/song1.jpg'
  },
  {
    id: 'song2',
    title: 'Chanson Test 2',
    artist: 'Autre Artiste',
    album: 'Autre Album',
    duration: 240,
    coverUrl: 'https://example.com/song2.jpg'
  }
];

/**
 * Données de test pour l'authentification
 */
export const mockUser = {
  id: 'user1',
  email: 'test@example.com',
  username: 'testuser',
  password: 'hashedpassword123',
  createdAt: new Date()
};

export const mockAuthData = {
  register: {
    email: 'newuser@example.com',
    password: 'password123',
    username: 'newuser'
  },
  login: {
    email: 'test@example.com',
    password: 'password123'
  }
};

/**
 * Tokens JWT de test
 */
export const mockTokens = {
  valid: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXIxIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwidXNlcm5hbWUiOiJ0ZXN0dXNlciIsImlhdCI6MTY0MDk5NTIwMCwiZXhwIjoxNjQxNjAwMDAwfQ.invalid-signature',
  expired: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXIxIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwidXNlcm5hbWUiOiJ0ZXN0dXNlciIsImlhdCI6MTY0MDk5NTIwMCwiZXhwIjoxNjQwOTk1MjAwfQ.expired-token'
};
