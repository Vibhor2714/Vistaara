import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Movie from './models/Movie.js';

dotenv.config();
await connectDB();

const demoVideo = 'https://res.cloudinary.com/demo/video/upload/dog.mp4';

await Movie.deleteMany();
await Movie.insertMany([
  {
    title: 'Lost in Space 2',
    description: 'A stranded family crosses a frozen alien world while a quiet signal rewrites their mission.',
    genre: 'Sci-Fi',
    categories: ['Trending', 'Featured'],
    thumbnail: '/lost-in-space-2.jpg',
    banner: '/lost-in-space-2.jpg',
    bannerFit: 'contain',
    videoUrl: demoVideo,
    duration: '2h 12m',
    year: 2026,
    rating: 'TV-14',
    isFeatured: true
  },
  {
    title: 'Dhunrandhar 2 : The revenge',
    description: 'A courier with a stolen drive becomes the target of every syndicate in the city.',
    genre: 'Action',
    categories: ['Trending'],
    thumbnail: '/dhurandhar-2-revenge.jpeg',
    banner: '/dhurandhar-2-revenge.jpeg',
    bannerFit: 'contain',
    videoUrl: demoVideo,
    duration: '1h 48m',
    year: 2025,
    rating: 'PG-13'
  }
]);

console.log('Seeded demo movies');
process.exit(0);
