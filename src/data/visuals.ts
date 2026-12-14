// Real case-study visuals, by project slug and slot index (0–2).
// A slot without an entry keeps the placeholder in pages/projects/[slug].astro.
import type { ImageMetadata } from 'astro';
import watchAv1 from '../assets/projects/twisto/apple-watch-social.av1.mp4';
import watchH264 from '../assets/projects/twisto/apple-watch-social.h264.mp4';
import watchPoster from '../assets/projects/twisto/apple-watch-social.poster.jpg';
import szopiAv1 from '../assets/projects/twisto/szopi-video.av1.mp4';
import szopiH264 from '../assets/projects/twisto/szopi-video.h264.mp4';
import szopiPoster from '../assets/projects/twisto/szopi-video.poster.jpg';
import zmTextAv1 from '../assets/projects/zenimator/demo-text.av1.mp4';
import zmTextH264 from '../assets/projects/zenimator/demo-text.h264.mp4';
import zmTextPoster from '../assets/projects/zenimator/demo-text.poster.jpg';
import zmGenAv1 from '../assets/projects/zenimator/demo-generate.av1.mp4';
import zmGenH264 from '../assets/projects/zenimator/demo-generate.h264.mp4';
import zmGenPoster from '../assets/projects/zenimator/demo-generate.poster.jpg';
import zmParamsAv1 from '../assets/projects/zenimator/demo-params.av1.mp4';
import zmParamsH264 from '../assets/projects/zenimator/demo-params.h264.mp4';
import zmParamsPoster from '../assets/projects/zenimator/demo-params.poster.jpg';
import camV01 from './cameras/zenimator-v01.json';
import camV02 from './cameras/zenimator-v02.json';
import camV03 from './cameras/zenimator-v03.json';

// Plate hues from the Twisto brand book: purple #4E0F89, light purple #795CD3,
// green #2ECD5C. VideoPair mixes them into the page colour, per theme.
const TWISTO = { purple: '#4e0f89', violet: '#795cd3', green: '#2ecd5c' };

export interface MotionItem {
  sources: { src: string; type: string }[]; // best first (AV1, then H.264)
  poster: ImageMetadata;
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
// A screen recording of a live product (ScreenVideo.astro).
export interface ScreenItem {
  sources: { src: string; type: string }[]; // best first (AV1, then H.264)
  poster: ImageMetadata;
  width: number; // intrinsic video size
  height: number;
  label: string; // accessible description of what plays
  // Phones (≤ 37.4375rem): the same video fills a 4:5 frame and a virtual camera frames it, keyed
  // in source pixels (crop centre cx/cy, crop width w; height = w × 1.25), eased between keys.
  phone?: { keys: CameraKey[] }; // src/data/cameras/<slug>-v0N.json
}
export interface CameraKey { t: number; cx: number; cy: number; w: number }
export type Visual =
  | { type: 'video-pair'; label: string; items: [MotionItem, MotionItem] }
  | { type: 'screen-video'; item: ScreenItem } // ScreenVideo.astro: one screen recording of the live app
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
  zenimator: {
    // The author's v1.3 recording: an illustration goes from Figma to a generated animation. The
    // browser's link-preview bubble is patched out, the window's dark rim is cropped off.
    0: {
      type: 'screen-video',
      item: {
        sources: [
          { src: zmGenAv1, type: 'video/mp4; codecs="av01.0.09M.08"' },
          { src: zmGenH264, type: 'video/mp4' },
        ],
        poster: zmGenPoster, width: 1696, height: 1056,
        label: 'Screen recording of ZENimator: an illustration of Zenek among gears is exported as an SVG from the ZenDS library in Figma, attached in ZENimator with a written brief and generated; the animation then plays in the studio, the gears turning while Zenek floats and writes on his page.',
        phone: { keys: camV01.keys },
      },
    },
    // The author's v1.3 recording: switching projects and tuning layers in the right panel. The
    // browser's link-preview bubble is patched out, the window's dark rim is cropped off.
    1: {
      type: 'screen-video',
      item: {
        sources: [
          { src: zmParamsAv1, type: 'video/mp4; codecs="av01.0.09M.08"' },
          { src: zmParamsH264, type: 'video/mp4' },
        ],
        poster: zmParamsPoster, width: 1696, height: 1056,
        label: 'Screen recording of ZENimator: another project, an animation of Zenek dancing, is opened from the list; its layers, such as the ground shadow and the body, are selected and tuned in the right panel (shadow spread, jump height, dance lean, scale and intensity) while the animation keeps playing.',
        phone: { keys: camV02.keys },
      },
    },
    // The author's v1.2 demo: text slots and localisation, then export (the macOS save dialog
    // and the localhost status bar are cut out of the recording).
    2: {
      type: 'screen-video',
      item: {
        sources: [
          { src: zmTextAv1, type: 'video/mp4; codecs="av01.0.09M.08"' },
          { src: zmTextH264, type: 'video/mp4' },
        ],
        poster: zmTextPoster, width: 1884, height: 1078,
        label: 'Screen recording of ZENimator: the speech bubble’s text in an astronaut animation is changed from English to Spanish and Polish and the bubble resizes to fit; then the export window offers formats for web, mobile, video and developers, and the animation is saved as an HTML file.',
        phone: { keys: camV03.keys },
      },
    },
  },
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
          poster: watchPoster, width: 696, height: 872,
          label: 'Animated social ad: Twisto Apple Watch giveaway, ending on the #Twistuj hashtag',
          noun: 'animation', hue: TWISTO.purple, glow: TWISTO.violet,
          dark: { hue: TWISTO.violet, glow: '#9d86f0', boost: 1.8 },
        },
        {
          sources: [
            { src: szopiAv1, type: 'video/mp4; codecs="av01.0.05M.08"' },
            { src: szopiH264, type: 'video/mp4' },
          ],
          poster: szopiPoster, width: 1184, height: 662,
          label: 'Video ad: shopping on Szopi.pl, ending on the Twisto logo',
          noun: 'video', hue: TWISTO.green,
        },
      ],
    },
    2: { type: 'twisto-brand' },
  },
};
