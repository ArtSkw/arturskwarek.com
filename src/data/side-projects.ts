// Side projects: one card each, linking straight out. Descriptions are the
// GitHub repo descriptions (author's own words).
export type SideProject = { name: string; description: string; url: string; repo: string };

export const sideProjects: SideProject[] = [
  {
    name: 'Dino Mazes',
    description:
      'A maze game for kids aged 4–6, with painted 2D art layered over mazes drawn in code. Every maze is new and has exactly one way to the treasure.',
    url: 'https://artskw.github.io/dino-mazes/',
    repo: 'https://github.com/ArtSkw/dino-mazes',
  },
  {
    name: 'The Book of Magical Tales',
    description:
      'A storybook for parent and child to read together, in Polish or English. The child makes kind choices, and small details of the tale change.',
    url: 'https://artskw.github.io/the-book-of-magical-tales/',
    repo: 'https://github.com/ArtSkw/the-book-of-magical-tales',
  },
  {
    name: "Gustav's Forge",
    description: 'A real-time 3D medieval sword customizer set in a cinematic forge, built with React and Three.js.',
    url: 'https://artskw.github.io/sword-forge-app/',
    repo: 'https://github.com/ArtSkw/sword-forge-app',
  },
  {
    name: 'ZEN Design Team',
    description:
      'A living 3D gratitude card for my design team: procedurally built mascots with idle conversations and a hand-drawn world, built with React and Three.js.',
    url: 'https://artskw.github.io/zen-design-team/',
    repo: 'https://github.com/ArtSkw/zen-design-team',
  },
];
