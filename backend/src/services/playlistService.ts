import { prisma } from '../config/database';
import { Prisma } from '@prisma/client';

// Type pour les playlists avec relations
type PlaylistWithRelations = Prisma.PlaylistGetPayload<{
  include: {
    user: true;
    playlistSongs: {
      include: {
        song: true;
      };
    };
  };
}>;

/**
 * Service pour la gestion des playlists
 */
export class PlaylistService {
  /**
   * Récupère toutes les playlists avec leurs relations
   */
  async getAllPlaylists(): Promise<PlaylistWithRelations[]> {
    return prisma.playlist.findMany({
      include: {
        user: true,
        playlistSongs: {
          include: {
            song: true,
          },
        },
      },
    });
  }

  /**
   * Récupère une playlist par son ID avec ses relations
   */
  async getPlaylistById(id: string): Promise<PlaylistWithRelations | null> {
    return prisma.playlist.findUnique({
      where: { id },
      include: {
        user: true,
        playlistSongs: {
          include: {
            song: true,
          },
        },
      },
    });
  }

  /**
   * Crée une nouvelle playlist
   */
  async createPlaylist(data: Prisma.PlaylistCreateInput): Promise<PlaylistWithRelations> {
    return prisma.playlist.create({
      data,
      include: {
        user: true,
        playlistSongs: {
          include: {
            song: true,
          },
        },
      },
    });
  }

  /**
   * Met à jour une playlist existante
   */
  async updatePlaylist(id: string, data: Prisma.PlaylistUpdateInput): Promise<PlaylistWithRelations | null> {
    try {
      return await prisma.playlist.update({
        where: { id },
        data,
        include: {
          user: true,
          playlistSongs: {
            include: {
              song: true,
            },
          },
        },
      });
    } catch (error) {
      return null; // Playlist non trouvée
    }
  }

  /**
   * Supprime une playlist
   */
  async deletePlaylist(id: string): Promise<boolean> {
    try {
      await prisma.playlist.delete({
        where: { id },
      });
      return true;
    } catch (error) {
      return false; // Playlist non trouvée
    }
  }

  /**
   * Ajoute une chanson à une playlist
   */
  async addSongToPlaylist(playlistId: string, songId: string, order?: number): Promise<boolean> {
    try {
      await prisma.playlistSong.create({
        data: {
          playlistId,
          songId,
          order: order || 0,
        },
      });
      return true;
    } catch (error) {
      return false; // Chanson déjà dans la playlist ou erreur
    }
  }

  /**
   * Retire une chanson d'une playlist
   */
  async removeSongFromPlaylist(playlistId: string, songId: string): Promise<boolean> {
    try {
      await prisma.playlistSong.delete({
        where: {
          playlistId_songId: {
            playlistId,
            songId,
          },
        },
      });
      return true;
    } catch (error) {
      return false; // Chanson non trouvée dans la playlist
    }
  }
}
