// Site-wide facts. Source: docs/CONTENT-INVENTORY.md (current Framer site).
import zenIcon from '../assets/logos/zen.svg';
import docplannerIcon from '../assets/logos/docplanner.svg';
import twistoIcon from '../assets/logos/twisto.svg';
import schneiderIcon from '../assets/logos/schneider.svg';

export const site = {
  name: 'Artur Skwarek',
  title: 'Artur Skwarek | Design engineer & tinkerer',
  description:
    'Design engineer and tinkerer from Gda\u0144sk. I design and build everyday payments at ZEN.COM; before that, products at Docplanner, Twisto and Schneider Electric.',
  location: 'Gdańsk, Poland',
  bookingUrl: 'https://cal.com/artur-skwarek',
  email: 'art.skwar@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arturskwarek' },
    { label: 'GitHub', href: 'https://github.com/ArtSkw' },
    { label: 'X', href: 'https://x.com/ArtSkwar' },
  ],
};

// Colour marks: the current site's "I worked for" row (archive/framer); Schneider's
// "SE" symbol comes from its 2007 logo (Wikimedia Commons). They fill the project
// placeholders. `mono` = a one-colour SVG in src/assets/icons/ for inline links.
// `dark: 'invert'` = a black colour mark that needs inverting on a dark background.
export const companies = {
  'ZEN.COM': { url: 'https://www.zen.com', icon: zenIcon, mono: 'zen', dark: 'invert' },
  Docplanner: { url: 'https://www.docplanner.com', icon: docplannerIcon, mono: 'docplanner' },
  Twisto: { url: 'https://www.twisto.pl', icon: twistoIcon, mono: 'twisto' },
  'Schneider Electric': { url: 'https://www.se.com', icon: schneiderIcon, mono: 'schneider' },
} as const;
export type CompanyName = keyof typeof companies;

// Under the hero bubble. Flip `open` when you are not looking for a role:
// open = a "Let's talk" reply to cal.com; closed = red dot + closedText, no call to action.
export const availability = {
  open: true,
  cta: 'Let’s talk',
  closedText: 'Not looking right now',
};

// Every link that leaves the site opens in a new tab (author's rule), so the
// portfolio stays open behind it. Spread on the <a>, plus <NewTab /> for screen readers.
export const newTab = { target: '_blank', rel: 'noopener' } as const;

// Résumé: drop the PDF at public/<resume>. The footer links it only once the file exists.
export const resume = 'artur-skwarek-resume.pdf';

// The hero intro: who I am, then the companies newest first. A part is plain text or
// a company link. Docplanner = code, then payments design; Schneider = marketing + web —
// worded so "websites" never repeats, and Schneider is not framed as a first job.
export type Part = string | { company: CompanyName };
const c = (company: CompanyName) => ({ company });
export const intro: { greeting: string; parts: Part[] } = {
  greeting: "Hi! I'm Artur,",
  parts: [
    'a design engineer and tinkerer. These days I’m building everyday payments at ', c('ZEN.COM'),
    '. Before that I built web services, then designed payments at ', c('Docplanner'),
    ', helped launch ', c('Twisto'), ' in Poland, and worked on marketing and web projects at ', c('Schneider Electric'), '.',
  ],
};

// Section headings: a matching pair, work first.
export const headings = { work: 'At work', after: 'After hours, mostly inspired by my son' };
