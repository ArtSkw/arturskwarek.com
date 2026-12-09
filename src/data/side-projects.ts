// Side projects: one card each, linking straight out. Descriptions are the
// GitHub repo descriptions (author's own words). `film` is the card's trailer: a muted loop rendered from the
// project's own scene (optionally HEVC first, where it is the cleaner file for its size, then AV1, then H.264, in MP4, and its first frame as the poster, also the reduced-motion and no-JS still).
import type { ImageMetadata } from 'astro';
import dinoAv1 from '../assets/side-projects/dino-mazes.av1.mp4';
import dinoH264 from '../assets/side-projects/dino-mazes.h264.mp4';
import dinoPoster from '../assets/side-projects/dino-mazes.poster.jpg';
import forgeAv1 from '../assets/side-projects/gustavs-forge.av1.mp4';
import forgeH264 from '../assets/side-projects/gustavs-forge.h264.mp4';
import forgePoster from '../assets/side-projects/gustavs-forge.poster.jpg';
import zenAv1 from '../assets/side-projects/zen-design-team.av1.mp4';
import zenH264 from '../assets/side-projects/zen-design-team.h264.mp4';
import zenPoster from '../assets/side-projects/zen-design-team.poster.jpg';
import talesAv1 from '../assets/side-projects/magical-tales.av1.mp4';
import talesHevc from '../assets/side-projects/magical-tales.hevc.mp4';
import talesH264 from '../assets/side-projects/magical-tales.h264.mp4';
import talesPoster from '../assets/side-projects/magical-tales.poster.jpg';

export type Film = { av1: string; hevc?: string; h264: string; poster: ImageMetadata };

export type SideProject = { name: string; description: string; url: string; repo: string; film: Film };

export const sideProjects: SideProject[] = [
  {
    name: 'Dino Mazes',
    description:
      'A maze game for kids aged 4–6, with painted 2D art layered over mazes drawn in code. Every maze is new and has exactly one way to the treasure.',
    url: 'https://artskw.github.io/dino-mazes/',
    repo: 'https://github.com/ArtSkw/dino-mazes',
    film: { av1: dinoAv1, h264: dinoH264, poster: dinoPoster },
  },
  {
    name: "Gustav's Forge",
    description: 'A real-time 3D medieval sword customizer set in a cinematic forge, built with React and Three.js.',
    url: 'https://artskw.github.io/sword-forge-app/',
    repo: 'https://github.com/ArtSkw/sword-forge-app',
    film: { av1: forgeAv1, h264: forgeH264, poster: forgePoster },
  },
  {
    name: 'The Book of Magical Tales',
    description:
      'A storybook for parent and child to read together, in Polish or English. The child makes kind choices, and small details of the tale change.',
    url: 'https://artskw.github.io/the-book-of-magical-tales/',
    repo: 'https://github.com/ArtSkw/the-book-of-magical-tales',
    film: { av1: talesAv1, hevc: talesHevc, h264: talesH264, poster: talesPoster },
  },
  {
    name: 'ZEN Design Team',
    description:
      'A living 3D gratitude card for my design team: procedurally built mascots with idle conversations and a hand-drawn world, built with React and Three.js.',
    url: 'https://artskw.github.io/zen-design-team/',
    repo: 'https://github.com/ArtSkw/zen-design-team',
    film: { av1: zenAv1, h264: zenH264, poster: zenPoster },
  },
];
