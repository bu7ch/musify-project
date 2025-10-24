import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding...');

  // Créer un utilisateur de test
  const user = await prisma.user.create({
    data: {
      username: 'testuser',
      email: 'test@example.com',
      password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8QzKz2a', // password123
    },
  });

  console.log('✅ Utilisateur créé:', user);

  // Créer des chansons de test
  const songs = await Promise.all([
    prisma.song.create({
      data: {
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        album: 'A Night at the Opera',
        duration: 355,
        coverUrl: 'https://example.com/queen-cover.jpg',
      },
    }),
    prisma.song.create({
      data: {
        title: 'Hotel California',
        artist: 'Eagles',
        album: 'Hotel California',
        duration: 391,
        coverUrl: 'https://example.com/eagles-cover.jpg',
      },
    }),
    prisma.song.create({
      data: {
        title: 'Stairway to Heaven',
        artist: 'Led Zeppelin',
        album: 'Led Zeppelin IV',
        duration: 482,
        coverUrl: 'https://example.com/zeppelin-cover.jpg',
      },
    }),
  ]);

  console.log('✅ Chansons créées:', songs.length);

  // Créer une playlist de test
  const playlist = await prisma.playlist.create({
    data: {
      title: 'Classic Rock Hits',
      description: 'Les meilleurs tubes du rock classique',
      coverUrl: 'https://example.com/classic-rock-cover.jpg',
      userId: user.id,
    },
  });

  console.log('✅ Playlist créée:', playlist);

  // Ajouter des chansons à la playlist
  const playlistSongs = await Promise.all([
    prisma.playlistSong.create({
      data: {
        playlistId: playlist.id,
        songId: songs[0].id,
        order: 1,
      },
    }),
    prisma.playlistSong.create({
      data: {
        playlistId: playlist.id,
        songId: songs[1].id,
        order: 2,
      },
    }),
    prisma.playlistSong.create({
      data: {
        playlistId: playlist.id,
        songId: songs[2].id,
        order: 3,
      },
    }),
  ]);

  console.log('✅ Chansons ajoutées à la playlist:', playlistSongs.length);

  console.log('🎉 Seeding terminé avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
