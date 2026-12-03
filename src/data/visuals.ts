// Real case-study visuals, by project slug and slot index (0–2).
// A slot without an entry keeps the placeholder in pages/projects/[slug].astro.
import watchAv1 from '../assets/projects/twisto/apple-watch-social.av1.mp4';
import watchH264 from '../assets/projects/twisto/apple-watch-social.h264.mp4';
import watchPoster from '../assets/projects/twisto/apple-watch-social.poster.jpg';
import szopiAv1 from '../assets/projects/twisto/szopi-video.av1.mp4';
import szopiH264 from '../assets/projects/twisto/szopi-video.h264.mp4';
import szopiPoster from '../assets/projects/twisto/szopi-video.poster.jpg';

// Plate hues from the Twisto brand book: purple #4E0F89, light purple #795CD3,
// green #2ECD5C. VideoPair mixes them into the page colour, per theme.
const TWISTO = { purple: '#4e0f89', violet: '#795cd3', green: '#2ecd5c' };

export interface MotionItem {
  sources: { src: string; type: string }[]; // best first (AV1, then H.264)
  poster: string;
  width: number; // intrinsic video size
  height: number;
  label: string; // accessible description of what plays
  noun: 'animation' | 'video'; // for "Pause animation" / "Play video"
  hue: string; // plate tint and the light in its far corner
  glow?: string; // the light in its near corner (defaults to hue)
  // Dark theme: a lighter hue/glow and a stronger mix where the brand hue is too deep to read
  // on the dark page (the brand purple mixed into near-black reads as black).
  dark?: { hue: string; glow?: string; boost: number };
}
export type Visual =
  | { type: 'video-pair'; label: string; items: [MotionItem, MotionItem] }
  | { type: 'twisto-brand' } // TwistoBrand.astro: the guidebook as a living collage
  | { type: 'twisto-film' } // TwistoFilm.astro: twistuj.pl, the app, the cards, the campaign
  | { type: 'se-web' } // SchneiderWeb.astro: the APC campaign websites
  | { type: 'se-brochure' } // SchneiderBrochure.astro: the healthcare tri-fold
  | { type: 'se-campaign' } // SchneiderCampaign.astro: the Edge Computing campaign across formats
  | { type: 'dp-pages' } // DocplannerPages.astro: the Web UI kit across MioDottore Pro pages
  | { type: 'dp-editor' } // DocplannerEditor.astro: the UI kit in HubSpot's design manager and page editor
  | { type: 'dp-sites' } // DocplannerSites.astro: careers, corporate and blog sites at desktop and mobile width
  | { type: 'pay-area' } // DpPayArea.astro: the doctors' Payments Area in the SaaS (overview, charge patient, request, rules)
  | { type: 'pay-wallet' } // DpPayWallet.astro: the patients' app (wallet, one-tap pay, transactions), unfolded
  | { type: 'pay-loop' } // DpPayLoop.astro: a doctor's request answered by the patient's phone, Pending to paid
  | { type: 'cash-hub' } // CashHub.astro: the Cash Hub in the app, a deposit from the first tap to the balance
  | { type: 'cash-euronet' } // CashEuronet.astro: a Euronet ATM and the app, a cardless deposit and withdrawal
  | { type: 'cash-card' }; // CashCard.astro: the CashCards dealt as a spread, the 50 picked; it pays at a shop through ZEN's checkout and the CashCard checkout, then the distributor's row in my.zen.com

export const visuals: Record<string, Record<number, Visual>> = {
  cash: {
    0: { type: 'cash-hub' },
    1: { type: 'cash-euronet' },
    2: { type: 'cash-card' },
  },
  'docplanner-payments': {
    0: { type: 'pay-area' },
    1: { type: 'pay-wallet' },
    2: { type: 'pay-loop' },
  },
  'docplanner-web': {
    0: { type: 'dp-pages' },
    1: { type: 'dp-editor' },
    2: { type: 'dp-sites' },
  },
  'schneider-electric': {
    0: { type: 'se-web' },
    1: { type: 'se-brochure' },
    2: { type: 'se-campaign' },
  },
  twisto: {
    0: { type: 'twisto-film' },
    1: {
      type: 'video-pair',
      label: 'Motion work for Twisto',
      items: [
        {
          sources: [
            { src: watchAv1, type: 'video/mp4; codecs="av01.0.04M.08"' },
            { src: watchH264, type: 'video/mp4' },
          ],
          poster: watchPoster.src, width: 696, height: 872,
          label: 'Animated social ad: Twisto Apple Watch giveaway, ending on the #Twistuj hashtag',
          noun: 'animation', hue: TWISTO.purple, glow: TWISTO.violet,
          dark: { hue: TWISTO.violet, glow: '#9d86f0', boost: 1.8 },
        },
        {
          sources: [
            { src: szopiAv1, type: 'video/mp4; codecs="av01.0.05M.08"' },
            { src: szopiH264, type: 'video/mp4' },
          ],
          poster: szopiPoster.src, width: 1184, height: 662,
          label: 'Video ad: shopping on Szopi.pl, ending on the Twisto logo',
          noun: 'video', hue: TWISTO.green,
        },
      ],
    },
    2: { type: 'twisto-brand' },
  },
};
