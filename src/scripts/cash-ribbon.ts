// The ZEN green ribbon of the Cash visuals (slots 01–03). Curls round 5 (archive/zen-cash/directions/ribbon-curls/ROUND5.md,
// shapes and ends ROUND5C.md; docs/DECISIONS.md "Ribbon curls round 3"): at the hand-overs between screens, one brush
// stroke from the brand's library winds itself behind the device of the moment, composed with it (its loops in the
// margins, its flick on free plate). Thick (the band 7.5 % of the plate's height, 6.2 % at 4:5), slow and graceful: it is
// drawn on from its faded start with the brush's flick leading (a long soft ease-out), the flick's drop falls off as the
// head arrives, it holds and leaves edge-on (the author's pick of three, round 5c); a slight turn and breath, no travel. One layer directly above the plate's background, under every device and screen, so it never covers
// UI (slot 03's monitor curl too: it winds round the monitor's corner, fully behind).
// Clock: the layer's opacity track (0 outside the curls: frame 0, the seam, no JS and reduced motion never show it) in
// the slot's own track list, compositor-run; a rAF reads that track's time and draws the frame from it alone, so pause,
// seek, sync and the QA tools drive it like every other track. The rAF runs only around a live curl (and while the clock
// isn't running: a seek can land anywhere); between curls a timer waits for the next one, so a playing loop costs the
// main thread nothing there. The turn is a WAAPI track on the layer's HTML box in the same list (seekable,
// compositor-run).
import { lean } from './lean-keyframes';

const NS = 'http://www.w3.org/2000/svg';
const GREEN = '#22E243';
// The flick glyphs (pluggable: a new glyph is one entry here), in band units: origin = the centre line's end point, +x =
// its heading, −y = the left of the heading. The first 0.45 band is a plain rectangle under the stroke (it hides the dash's
// round cap); `dot` = the separate drop beyond the nose (centre along / to the side of the heading, radius).
// drip: ZenDS 7737:15995 (Vector_99 the end, Vector_98 the dot), source band 42.44 (ROUND5C.md §2).
type Glyph = { d: string; dot: { along: number; side: number; r: number } };
const GLYPHS: Record<string, Glyph> = {
  drip: { dot: { along: 1.357, side: -0.352, r: 0.217 }, d: 'M-0.350 0.500L-0.350 -0.500L0.100 -0.500C0.305 -0.500 0.511 -0.510 0.719 -0.527C0.783 -0.533 0.844 -0.511 0.891 -0.470C0.939 -0.430 0.972 -0.372 0.980 -0.304C0.987 -0.235 0.969 -0.176 0.930 -0.129C0.891 -0.082 0.832 -0.049 0.761 -0.032C0.688 -0.016 0.629 0.019 0.582 0.068C0.535 0.116 0.501 0.176 0.479 0.240C0.456 0.309 0.421 0.373 0.367 0.421C0.314 0.469 0.240 0.498 0.141 0.500C0.127 0.501 0.114 0.500 0.100 0.500Z' },
};

// The curls (ROUND5C.md: brush strokes after ZenDS "ZEN Brushes" 7737:2 and the marketing assets): a centre line in its
// source box (drawn from its start; its end leads), the source stroke width `w` (the band), its ends (`start` default
// 'fade', `end` default 'flick'), `side` −1 mirrors the flick; `big` = scale against the band; `pin` (corner shapes): the
// box point that sits on an object's top right corner.
// Ends: 'flick' the brush glyph and its drop on that end; 'fade' the band fades out over clamp(0.14 L, 2.5, 5 bands),
// smoothstep, green all the way; 'round' a plain round cap (only where the end is hidden).
type End = 'round' | 'fade' | 'flick';
type Shape = { d: string; box: [number, number]; w: number; start?: End; end?: End; glyph?: string; side?: 1 | -1; big?: number; pin?: [number, number] };
const SHAPES: Record<string, Shape> = {
  // the brand's approved pieces (geometry of round 5), re-tipped
  'hook-s': { d: 'M201.83 238.09C176.55 276.46 39.59 251.33 37.52 170.63C35.46 89.93 176.94 -16.83 300.31 69.58C373.74 121.01 383.92 273.56 507.28 263.75', box: [545, 302], w: 75, big: 2 },
  'e-loop': { d: 'M336.73 20C146.17 157.46 355.87 367.22 413.78 278.37C427.9 256.71 420.34 218.07 375.15 188.97C311.49 135.1 148.94 77.65 95.73 118.77C33.56 166.8 97.28 251.1 135.12 290.83C207.38 367.1 124.69 450.47 72.84 391.94', box: [440.4, 431.6], w: 40, big: 1.15 },
  'zigzag': { d: 'M385.93 41.92C365.31 50.72 341.88 63.56 271.22 88.69C19.99 178.07 -15.79 234.29 119.92 192.02C255.63 149.75 373.69 120.47 249.11 190.27C124.53 260.08 84.24 342.23 248.68 265.36C413.12 188.5 564.5 173.76 564.5 173.76', box: [704, 339], w: 83.8, big: 2.2 },
  // slot 01 / 02 brush strokes (ROUND5C.md §5)
  'tall-loop-brush': { d: 'M20.0 157.5C30.0 157.6 40.0 158.2 50.0 157.8C60.0 157.4 70.0 156.9 79.8 155.2C89.6 153.5 99.9 151.8 108.8 147.6C117.6 143.3 126.0 136.9 132.7 129.8C139.5 122.7 145.2 113.9 149.2 105.0C153.2 96.0 156.2 85.8 156.8 76.1C157.5 66.3 156.9 55.2 153.2 46.5C149.6 37.8 142.7 26.9 134.9 23.7C127.4 20.5 114.4 22.3 107.4 26.8C100.1 31.5 95.3 43.0 92.4 52.1C89.5 61.3 89.4 72.0 89.9 81.9C90.5 91.8 92.3 102.0 95.6 111.3C98.9 120.6 103.8 129.7 109.6 137.7C115.4 145.6 122.8 153.0 130.6 158.9C138.5 164.9 147.7 169.4 156.8 173.5C165.8 177.6 175.5 180.7 185.0 183.4C194.6 186.2 204.4 188.5 214.3 190.0C224.1 191.6 234.2 192.7 244.1 192.7C254.1 192.7 264.2 191.7 274.0 190.2C283.9 188.6 293.6 186.2 303.3 183.6C312.9 180.9 322.5 177.9 331.7 174.2C341.0 170.6 349.9 165.9 358.9 161.5C367.9 157.1 376.7 152.3 385.7 148.0C394.7 143.7 403.9 139.7 413.1 135.8C422.3 131.8 431.4 127.6 440.7 124.1C450.1 120.7 459.6 117.4 469.2 114.9C478.9 112.3 488.8 110.4 498.6 108.9C508.5 107.5 518.5 106.3 528.5 105.9C538.4 105.5 550.6 106.3 558.5 106.4C563.6 106.6 567.0 106.7 571.2 106.8', box: [634.6, 212.7], w: 40 },
  // (volute-brush: its last 2.7 bands are one cubic, round 5c review: the source turned 36° in its last band, after a
  // straight run, and the flick joined it at an elbow; same end point and heading, the turn spread, no turn at the end)
  'volute-brush': { d: 'M407.2 306.9C406.0 299.7 405.3 292.3 403.5 285.2C401.7 278.2 399.4 271.1 396.3 264.5C393.1 257.9 389.4 251.4 384.8 245.8C380.2 240.2 374.7 234.8 368.6 231.1C362.4 227.4 355.1 224.6 348.1 223.5C341.0 222.5 333.3 223.1 326.2 224.7C319.2 226.2 312.2 229.4 305.9 233.0C299.7 236.6 293.6 241.1 288.5 246.2C283.4 251.4 279.5 257.8 275.5 263.9C271.5 270.1 268.3 276.7 264.8 283.1C261.2 289.5 257.9 296.1 254.2 302.4C250.5 308.7 246.7 315.0 242.4 321.0C238.1 326.9 233.6 332.7 228.5 338.0C223.5 343.4 218.1 348.4 212.4 352.9C206.6 357.4 200.5 361.6 194.1 365.1C187.7 368.7 181.1 372.1 174.2 374.4C167.3 376.8 160.0 378.7 152.8 379.1C145.6 379.4 137.8 378.8 131.0 376.6C124.3 374.3 117.6 370.2 112.3 365.3C107.1 360.5 102.7 354.0 99.6 347.6C96.4 341.1 94.5 333.7 93.5 326.5C92.5 319.4 92.5 311.8 93.5 304.6C94.5 297.4 96.9 290.3 99.7 283.5C102.4 276.8 106.0 270.3 109.9 264.1C113.8 257.9 118.2 252.0 122.9 246.4C127.6 240.7 132.7 235.4 138.0 230.3C143.2 225.3 148.9 220.5 154.6 216.0C160.4 211.5 166.4 207.3 172.6 203.3C178.7 199.3 185.1 195.6 191.5 192.1C198.0 188.6 204.5 185.3 211.2 182.4C217.9 179.4 224.7 176.6 231.7 174.3C238.7 172.0 245.8 169.9 253.0 168.8C260.2 167.8 268.0 166.5 274.9 168.0C281.7 169.5 291.4 172.5 294.1 177.5C296.7 182.3 295.1 192.2 291.7 197.2C288.1 202.4 279.3 205.5 272.5 207.5C265.7 209.5 257.5 210.6 250.7 209.1C244.0 207.7 236.1 204.1 231.7 199.0C227.4 194.0 225.2 185.7 224.5 178.7C223.8 171.6 225.4 163.9 227.6 157.0C229.7 150.1 233.2 143.3 237.4 137.5C241.7 131.6 247.0 126.1 252.9 121.9C258.8 117.8 265.8 114.6 272.7 112.7C279.7 110.8 287.4 110.1 294.5 110.8C301.7 111.5 308.9 114.1 315.5 116.8C322.2 119.7 328.3 124.0 334.7 127.6C341.1 131.2 347.2 135.6 353.8 138.5C360.5 141.4 367.6 144.6 374.7 145.2C381.7 145.7 389.8 144.7 396.1 141.7C402.4 138.8 408.5 133.3 412.4 127.5C416.4 121.7 418.7 113.9 419.6 106.9C420.5 99.8 419.6 92.1 417.8 85.1C416.1 78.1 412.9 71.2 409.2 65.0C405.4 58.7 400.7 52.9 395.5 47.7C390.4 42.6 384.4 38.0 378.2 34.3C372.0 30.5 365.2 27.4 358.3 25.1C351.4 22.8 344.0 21.3 336.8 20.6C329.5 19.8 322.1 19.9 314.8 20.5C307.5 21.1 300.3 22.6 293.1 24.2C286.0 25.8 278.9 27.8 272.0 30.1C265.0 32.4 258.2 35.2 251.5 38.2C244.8 41.2 238.3 44.6 231.9 48.2C225.6 51.8 219.4 55.8 213.4 60.0C207.4 64.2 201.6 68.7 196.0 73.4C190.4 78.1 184.9 83.1 179.8 88.3C174.6 93.5 169.6 98.9 164.9 104.5C160.1 110.0 155.7 115.9 151.1 121.7C130.7 147.4 112.7 182.3 63.8 187.3', box: [440, 399.2], w: 40 },
  'c-scroll-brush': { d: 'M337.6 470.7C329.0 475.8 320.5 481.1 311.8 486.0C303.1 490.9 294.6 496.4 285.4 500.3C276.3 504.2 266.6 507.0 256.9 509.4C247.2 511.7 237.2 513.4 227.3 514.2C217.4 515.1 207.3 515.3 197.3 514.6C187.4 513.9 177.4 512.4 167.7 510.2C158.0 508.0 148.3 505.2 139.0 501.5C129.7 497.9 120.7 493.4 112.1 488.4C103.5 483.3 95.4 477.4 87.5 471.2C79.7 465.0 72.2 458.2 65.2 451.1C58.2 444.0 51.4 436.6 45.5 428.6C39.6 420.6 33.9 412.1 29.9 403.0C25.8 394.0 22.8 384.1 21.3 374.4C19.8 364.6 19.7 354.3 20.8 344.5C22.0 334.7 24.4 324.6 28.1 315.5C31.8 306.3 37.0 297.4 43.0 289.6C49.1 281.8 56.5 274.6 64.4 268.6C72.2 262.5 81.0 257.3 90.1 253.4C99.2 249.5 109.1 246.5 118.9 245.2C128.7 243.9 139.0 244.2 148.8 245.5C158.6 246.7 168.6 249.1 177.9 252.5C187.2 255.8 196.0 260.9 204.7 265.8C213.5 270.6 221.9 276.1 230.2 281.7C238.5 287.3 246.3 293.5 254.4 299.4C262.4 305.3 270.3 311.5 278.6 317.1C286.9 322.6 295.4 327.9 304.2 332.7C313.0 337.5 321.8 342.3 331.1 345.8C340.5 349.3 350.3 352.0 360.1 353.6C369.9 355.2 380.0 356.1 389.9 355.6C399.8 355.1 409.9 353.3 419.5 350.6C429.0 347.9 438.6 344.2 447.2 339.4C455.9 334.6 464.1 328.5 471.5 321.8C478.8 315.2 485.5 307.5 491.3 299.4C497.1 291.3 501.7 282.3 506.0 273.3C510.4 264.4 514.0 255.0 517.4 245.6C520.8 236.2 523.9 226.6 526.4 217.0C528.9 207.3 531.1 197.5 532.3 187.6C533.5 177.7 533.9 167.6 533.5 157.6C533.1 147.7 531.9 137.6 529.9 127.9C527.8 118.1 525.0 108.4 521.4 99.1C517.8 89.9 513.6 80.6 508.2 72.2C502.8 63.9 494.6 55.2 489.2 49.1C485.5 44.8 482.7 42.1 479.4 38.6', box: [553.7, 535.1], w: 40 },
  'trefoil-brush': { d: 'M194.3 20.0C188.8 24.8 182.3 28.9 177.9 34.5C173.4 40.2 168.7 47.0 167.5 53.8C166.4 60.5 167.7 68.9 170.9 74.9C174.1 80.9 180.9 85.6 186.9 89.6C192.9 93.5 200.4 95.3 207.0 98.5C213.5 101.7 221.2 104.0 226.3 108.9C231.3 113.7 236.6 120.9 237.3 127.4C237.9 133.8 234.7 142.6 230.4 147.5C226.0 152.4 217.7 156.0 210.9 156.9C204.1 157.8 196.2 155.6 189.6 153.0C183.0 150.3 177.3 145.1 171.3 140.9C165.4 136.6 160.0 131.5 153.9 127.5C147.8 123.4 141.5 119.4 134.8 116.6C128.2 113.8 120.8 110.8 113.8 110.7C106.8 110.5 98.5 112.0 92.7 115.6C86.9 119.1 81.7 125.8 78.8 132.1C76.0 138.5 75.7 146.5 75.6 153.7C75.5 161.0 77.0 168.3 78.4 175.5C79.8 182.7 82.1 189.7 84.1 196.8C86.0 203.8 87.0 211.4 89.9 218.0C92.8 224.4 97.9 229.8 101.5 235.9C105.1 242.1 107.9 248.9 111.6 255.1C115.4 261.3 119.3 267.6 123.8 273.4C128.4 279.1 133.1 285.1 138.8 289.4C144.6 293.7 151.6 298.3 158.3 299.2C165.0 300.1 174.2 298.9 179.1 294.9C184.0 291.0 187.5 282.1 187.7 275.5C187.9 268.9 183.7 261.2 179.9 255.2C176.1 249.2 170.5 243.9 164.8 239.3C159.2 234.8 152.7 230.8 146.0 228.0C139.4 225.2 132.1 223.1 124.9 222.5C117.7 221.8 110.2 223.2 103.0 224.1C95.7 224.9 88.1 225.1 81.4 227.6C74.6 230.1 68.3 234.6 62.7 239.2C57.1 243.7 52.1 249.3 47.6 255.1C43.1 260.8 39.2 267.2 35.7 273.6C32.2 280.0 29.1 287.8 26.6 293.6C24.7 297.9 23.4 301.2 21.8 305.0', box: [257.5, 369.3], w: 40 },
  'spring-brush': { d: 'M20.0 94.8C26.9 92.2 33.6 89.3 40.6 87.2C47.6 85.0 54.8 83.2 62.0 82.2C69.2 81.1 76.7 80.5 84.0 81.0C91.2 81.4 98.7 82.6 105.5 84.9C112.4 87.2 119.2 90.6 125.1 94.8C131.0 99.0 136.4 104.3 140.8 110.1C145.2 115.8 148.8 122.4 151.6 129.1C154.3 135.9 156.3 143.1 157.3 150.3C158.3 157.5 158.6 165.2 157.3 172.3C156.0 179.3 154.1 187.7 149.6 192.7C145.2 197.5 136.9 202.3 130.8 202.0C124.6 201.8 116.8 196.4 112.7 191.2C108.6 185.9 107.0 177.5 106.3 170.4C105.6 163.3 107.5 155.9 108.6 148.7C109.8 141.5 111.3 134.3 113.1 127.2C115.0 120.1 117.2 113.1 119.7 106.2C122.2 99.3 124.9 92.5 128.0 85.8C131.0 79.2 134.3 72.6 138.0 66.2C141.6 59.9 145.4 53.6 149.9 47.8C154.3 42.0 158.9 35.9 164.5 31.4C170.1 26.9 176.7 22.0 183.4 20.7C190.1 19.4 198.7 20.5 204.8 23.5C210.9 26.6 216.1 33.1 219.9 39.1C223.7 45.2 225.8 52.6 227.7 59.6C229.6 66.7 230.4 74.1 231.2 81.3C231.9 88.6 231.0 96.1 232.2 103.3C233.4 110.4 234.6 118.3 238.2 124.3C241.8 130.3 247.6 136.6 253.8 139.3C260.0 141.9 269.3 142.8 275.2 140.3C281.0 137.7 286.7 130.3 288.7 124.1C290.8 117.7 288.8 109.4 287.2 102.4C285.7 95.3 281.3 88.8 279.4 81.8C277.5 74.8 274.9 67.2 275.7 60.3C276.5 53.4 279.3 45.2 284.0 40.6C288.8 36.0 296.9 33.7 304.2 32.7C312.2 31.5 321.7 34.2 330.4 35.0', box: [394.8, 222.1], w: 40 },
  // slot 03
  'loop-wave': { d: 'M30.9 20.0C27.9 29.5 23.7 38.8 21.9 48.6C20.2 58.3 19.6 68.6 20.4 78.4C21.1 88.3 23.3 98.3 26.4 107.7C29.4 117.2 33.8 126.4 38.8 135.0C43.8 143.6 49.8 151.8 56.3 159.3C62.8 166.8 70.1 173.8 77.8 180.1C85.6 186.4 93.9 192.2 102.6 197.0C111.3 201.8 120.6 206.1 130.1 208.8C139.6 211.5 150.0 213.6 159.7 213.0C169.4 212.3 180.0 209.7 188.2 204.9C196.5 200.1 204.6 192.3 209.4 184.1C214.2 175.9 217.1 165.1 217.2 155.5C217.4 145.9 214.6 135.1 210.1 126.7C205.6 118.2 198.0 110.2 190.0 104.9C181.9 99.6 171.6 96.4 161.9 94.9C152.3 93.5 141.8 94.3 132.1 96.0C122.4 97.7 112.4 100.8 103.6 105.1C94.7 109.5 86.0 115.2 79.0 122.1C72.0 129.0 65.9 137.5 61.6 146.4C57.4 155.2 54.7 165.3 53.5 175.1C52.3 184.9 52.7 195.3 54.5 205.0C56.3 214.6 59.7 224.5 64.3 233.2C69.0 241.9 75.4 250.0 82.3 257.0C89.3 264.0 97.7 269.9 106.1 275.2C114.6 280.4 123.8 284.6 133.0 288.5C142.2 292.3 151.8 295.5 161.3 298.3C170.9 301.2 180.6 303.6 190.4 305.8C200.1 308.0 210.0 309.8 219.8 311.5C229.7 313.2 239.6 314.7 249.5 316.1C259.4 317.5 269.3 318.5 279.2 319.9C289.1 321.3 299.2 322.1 308.8 324.6C318.5 327.0 328.0 330.4 337.0 334.6C346.1 338.8 354.7 344.1 362.9 349.8C371.1 355.4 378.8 361.9 386.3 368.5C393.8 375.1 400.8 382.3 407.8 389.4C414.9 396.5 421.6 403.9 428.5 411.1C435.4 418.4 442.2 425.7 449.3 432.8C456.4 439.8 463.5 446.8 471.2 453.3C478.8 459.8 486.6 466.1 495.0 471.5C503.3 476.9 512.1 482.0 521.3 485.9C530.4 489.8 541.7 493.1 549.8 495.1C555.5 496.5 559.8 496.7 564.8 497.6', box: [629.4, 518.5], w: 40 },
  'long-s': { d: 'M20.0 290.9C29.4 287.3 38.9 284.3 48.1 280.3C57.2 276.2 66.2 271.8 74.8 266.7C83.3 261.6 91.7 255.9 99.4 249.6C107.2 243.4 114.6 236.5 121.4 229.2C128.1 221.9 134.4 214.0 140.1 205.8C145.8 197.6 151.0 189.0 155.6 180.2C160.3 171.3 164.1 162.0 168.0 152.8C171.9 143.6 175.1 134.1 179.1 125.0C183.1 115.8 187.3 106.7 192.1 98.0C196.8 89.2 201.8 80.4 207.5 72.2C213.3 64.1 219.4 55.9 226.5 49.1C233.7 42.3 241.8 35.9 250.5 31.3C259.2 26.6 269.0 22.9 278.7 21.4C288.4 19.8 299.4 19.2 308.4 22.0C317.5 24.8 327.0 31.0 333.1 38.2C339.1 45.5 342.6 56.0 344.8 65.6C347.0 75.1 347.1 85.6 346.1 95.4C345.1 105.2 342.3 115.1 338.8 124.4C335.4 133.7 330.6 142.7 325.5 151.2C320.4 159.8 314.5 168.0 308.4 175.9C302.3 183.8 295.6 191.3 288.8 198.6C282.0 205.9 274.9 213.0 267.6 219.8C260.4 226.7 252.9 233.4 245.3 239.9C237.8 246.4 230.0 252.8 222.3 259.1C214.5 265.4 206.3 271.2 198.7 277.7C191.1 284.2 183.5 290.7 176.7 298.0C169.8 305.2 163.3 313.0 157.8 321.2C152.2 329.4 146.9 338.2 143.1 347.4C139.4 356.5 136.0 366.4 135.1 376.2C134.2 385.9 134.5 396.7 137.5 405.8C140.5 415.0 146.4 424.1 153.1 431.0C159.9 438.0 169.1 443.3 178.0 447.5C186.9 451.7 196.7 454.3 206.6 456.4C216.8 458.6 227.8 459.1 238.5 460.4', box: [366.7, 480.9], w: 40 },
  'corner-loop': { d: 'M20.0 144.9C29.9 143.6 39.9 142.4 49.7 141.0C59.6 139.5 69.6 138.1 79.3 136.0C89.1 133.9 98.7 131.2 108.3 128.3C117.9 125.5 127.4 122.2 136.8 118.8C146.2 115.5 155.6 112.0 164.8 108.2C174.0 104.4 183.3 100.5 192.1 95.8C201.0 91.2 210.2 86.5 217.7 80.1C225.1 73.8 235.1 66.4 236.8 58.0C238.5 49.7 234.1 36.5 228.0 30.2C222.0 23.8 209.2 18.9 200.7 20.0C192.2 21.1 181.4 29.2 177.0 36.9C172.7 44.5 173.2 56.5 174.6 65.9C176.1 75.4 181.1 84.9 186.0 93.4C190.9 102.0 199.0 108.8 204.2 117.3C209.4 125.8 213.6 135.0 217.0 144.3C220.5 153.6 223.7 163.4 225.2 173.2C226.6 182.9 226.5 193.2 225.6 203.1C224.8 213.0 222.7 222.9 220.1 232.5C217.4 242.1 213.9 251.5 209.9 260.7C205.9 269.8 201.0 278.6 196.3 287.4C191.6 296.2 186.7 305.0 181.8 313.7C176.8 322.3 171.5 330.8 166.5 339.5C161.5 348.2 156.5 356.9 151.9 365.7C147.2 374.5 142.6 383.4 138.4 392.5C134.2 401.6 129.6 410.6 126.6 420.1C123.7 429.5 120.7 439.5 120.6 449.3C120.4 459.0 121.3 470.4 125.7 478.6C130.1 486.8 138.6 494.8 147.0 498.7C155.4 502.5 167.9 502.5 176.1 501.7C182.2 501.1 186.6 498.4 191.9 496.7', box: [257.1, 523.6], w: 40, start: 'round', pin: [91.1, 21.9] },
};

/** One curl. Its target point: `el`'s centre moved by dx, dy (fractions of its width and height), or `plate` (fractions of
 *  the plate), or, with `pin` and a corner shape, the top right corner of `pin`'s box. The shape's box centre (or `anchor`:
 *  'start' = the path's first point, or a box point) sits on it; rotated, mirrored, `size` × the shape's proportion. */
export type RibbonCurl = {
  t0: number; // loop ms: the curl starts
  el: Element; // the device it belongs to (measured unless `plate` is set; its tracks are seeked to measure)
  shape: string; // a SHAPES key
  dx?: number;
  dy?: number;
  plate?: [number, number];
  anchor?: 'start' | [number, number];
  pin?: Element; // corner shapes: the object whose top right corner the shape's pin sits on
  rot?: number; // degrees
  flip?: boolean; // mirror left ↔ right
  size?: number;
  hold?: number; // ms (≥ 350): overrides HOLD (it still gives way to the next curl)
  on?: number; // ms from t0 to fully drawn (default: from its length, see SPEED)
  out?: number; // ms of the edge-on exit (default OUT): shorter where the scene moves over the curl soon after
  measureAt?: number; // loop ms at which the device is measured (default t0 + on)
};

type Run = [number, number];
type Layer = { g: SVGGElement; inner: SVGGElement; body: SVGPathElement; tail: SVGPathElement | null; tg: Element | null; head: SVGPathElement | null; hg: Element | null; tip: SVGGElement; tip0: SVGGElement; on: boolean };
type Built = { layer: Layer; t0: number; on: number; hold: number; out: number; life: number; w: number; L: number; n: number; pts: Float32Array; cx: number; cy: number; dir: number; start: End; end: End; side: number; F: number; dot: SVGCircleElement | null; shape: string; sw: string; bo: string };

// the entry (author, round 5c review: slower and gentler, so it never pulls the eye from the screens): the stroke starts
// 140 ms in and is drawn on at one perceived speed, SPEED bands a second (its duration clamped to ON_MIN … ON_MAX), on a
// sine ease-in-out; the flick's drop swells in as the head arrives (from on − 150 ms, 420 ms, no overshoot); it turns from
// −3° to 0° and breathes 2 %, then drifts 1°: no travel. Then it holds (HOLD) and leaves edge-on over OUT (ROUND5.md §D
// exit 3, the author's pick 2026-12-04): the tail retreats a little as the band thins to a thread, the band fades, the drop
// swells slightly and goes last. A curl's hold gives way first when the next curl is near (≥ GAP between them, never
// under 350 ms).
const LEAD = 140, SPEED = 15, ON_MIN = 1800, ON_MAX = 2400, GAP = 1500, HOLD = 650, OUT = 1200;
// cubic-bézier as a function (bisection on x: robust for every curve here)
const bez = (x1: number, y1: number, x2: number, y2: number) => {
  const B = (a: number, b: number, t: number) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let k = 0; k < 24; k++) { t = (lo + hi) / 2; if (B(x1, x2, t) < x) lo = t; else hi = t; }
    return B(y1, y2, t);
  };
};
const eDot = bez(0.25, 0.1, 0.25, 1), eSwell = bez(0.22, 0.6, 0.36, 1), eCalm = bez(0.4, 0, 0.6, 1), eEdge = bez(0.5, 0, 0.75, 0), eDotOut = bez(0.5, 0, 1, 0.6);
const inOutSine = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sstep = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const f1 = (v: number) => v.toFixed(1);
let uid = 0;

// The centre line as points every ~`step` px along it (absolute M / C / L only).
const sample = (d: string, step: number) => {
  const poly: number[] = [];
  let x = 0, y = 0;
  for (const [, c, args] of d.matchAll(/([MCL])([^MCL]*)/g)) {
    const v = (args.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    if (c === 'M') { [x, y] = v; poly.push(x, y); continue; }
    if (c === 'L') { for (let k = 0; k < v.length; k += 2) { [x, y] = [v[k], v[k + 1]]; poly.push(x, y); } continue; }
    for (let k = 0; k + 5 < v.length; k += 6) {
      const [x1, y1, x2, y2, x3, y3] = v.slice(k, k + 6);
      for (let j = 1; j <= 48; j++) { const t = j / 48, u = 1 - t, a = u * u * u, b = 3 * u * u * t, e = 3 * u * t * t, f = t * t * t; poly.push(a * x + b * x1 + e * x2 + f * x3, a * y + b * y1 + e * y2 + f * y3); }
      [x, y] = [x3, y3];
    }
  }
  const cum = [0];
  for (let i = 2; i < poly.length; i += 2) cum.push(cum[cum.length - 1] + Math.hypot(poly[i] - poly[i - 2], poly[i + 1] - poly[i - 1]));
  const L = cum[cum.length - 1], n = Math.max(2, Math.ceil(L / step)), pts = new Float32Array((n + 1) * 2);
  for (let i = 0, k = 0; i <= n; i++) {
    const s = (i / n) * L; while (k < cum.length - 2 && cum[k + 1] < s) k++;
    const w = (s - cum[k]) / (cum[k + 1] - cum[k] || 1);
    pts[i * 2] = poly[k * 2] + (poly[k * 2 + 2] - poly[k * 2]) * w; pts[i * 2 + 1] = poly[k * 2 + 1] + (poly[k * 2 + 3] - poly[k * 2 + 1]) * w;
  }
  return { L, n, pts };
};

export function cashRibbon(plate: HTMLElement) {
  // the layer: an HTML box directly above the plate's background, under the scene, that carries the tracks (visibility, the
  // turn, the opacity: Chrome composites none of them on an SVG element, and a 4× slower CPU then drew at 30 fps), and the
  // SVG in it
  const box = document.createElement('div'), svg = document.createElementNS(NS, 'svg');
  box.className = 'rb'; box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;visibility:hidden;transform-origin:0 0;will-change:transform';
  svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden';
  box.append(svg);
  let curls: Built[] = [], clock: Animation | null = null, D = 1, last = -1, raf = 0, timer = 0, seen = false, fresh = true;

  const at = (p: Built, s: number): [number, number, number, number] => {
    const f = Math.min(Math.max(s / p.L, 0), 1) * p.n, i = Math.min(p.n - 1, f | 0), k = f - i, a = i * 2;
    const x0 = p.pts[a], y0 = p.pts[a + 1], x1 = p.pts[a + 2], y1 = p.pts[a + 3];
    let tx = x1 - x0, ty = y1 - y0; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, tx, ty];
  };

  // One frame from the clock's time alone (seek twice to one time: the same frame): the stretch, the ends, the exit's
  // per-frame part, as attributes, each written only when it changes. (The turn and breath are a track: `turnKf`.)
  // (first: the clock is in its first cycle, where a curl that spans the seam has no carried part: no curl at t = 0 on
  // the very first play)
  const draw = (t: number, first = false) => {
    for (const p of curls) {
      const e = (((t - p.t0) % D) + D) % D, live = e > 0 && e < p.life && !(first && t < p.t0), x = e - p.on - p.hold; // (a curl may span the seam)
      const s1 = live ? p.L * inOutSine(cl((e - LEAD) / (p.on - LEAD))) : 0;
      // the exit's per-frame part: the tail's retreat, the band's thinning, the body's fade, the drop
      let s0 = 0, wk = 1, bo = 1, dk = 1;
      if (live && x > 0) {
        const m = p.out / 900, k = eEdge(cl(x / (640 * m)));
        s0 = p.L * 0.18 * k; wk = 1 - 0.72 * k; bo = 1 - eCalm(cl((x - 340 * m) / (300 * m)));
        dk = x < 640 * m ? 1 : x < 740 * m ? 1 + 0.15 * eSwell((x - 640 * m) / (100 * m)) : 1.15 * (1 - eDotOut(cl((x - 740 * m) / (160 * m))));
      }
      const pieces: Run[] = live && s1 - s0 >= 1.5 ? [[s0, s1]] : [];
      if (p.dot) {
        // the flick's drop: it swells in off the nose as the head arrives and leaves with the exit
        const pop = (!live ? 0 : eDot(cl((e - p.on + 150) / 420))) * dk;
        set(p.dot, 'visibility', pop > 0.001 ? 'visible' : 'hidden');
        if (pop > 0.001) set(p.dot, 'transform', `translate(${p.dot.getAttribute('cx')} ${p.dot.getAttribute('cy')}) scale(${pop.toFixed(3)}) translate(${-+p.dot.getAttribute('cx')!} ${-+p.dot.getAttribute('cy')!})`);
      }
      const sw = f1(p.w * wk), bos = bo.toFixed(3);
      const l = p.layer;
      if (sw !== p.sw) for (const x of [l.body, l.tail, l.head]) x?.setAttribute('stroke-width', sw);
      if (bos !== p.bo) l.inner.setAttribute('opacity', bos);
      paint(l, p, pieces, wk);
      p.sw = sw; p.bo = bos;
    }
  };
  // The curl's turn and breath (the entry's −3° → 0° and 98 → 100 %, then a 1° drift) as one
  // track of the layer's CSS translate / rotate / scale, sampled every 40 ms: composited, so a holding curl costs no
  // repaint (per-frame writes repainted the whole layer: 30 fps at 4× CPU).
  const turnKf = () => {
    // (samples as [ms, frame]; a curl that spans the seam is split there, the same frame at D and at 0)
    const N = { translate: '0px 0px', rotate: '0deg', scale: '1' }, fr: [number, Keyframe][] = [];
    let head: Keyframe = N, tail: Keyframe = N;
    for (const p of curls) {
      const at = (e: number) => {
        // about the curl's centre c: translate c − R·S·c, then rotate, then scale (CSS's order, transform-origin 0 0)
        const on = sstep(e / p.on), rot = (-3 * (1 - on) + cl((e - p.on) / (p.life - p.on))) * p.dir, sc = 0.98 + 0.02 * on;
        const a = (rot * Math.PI) / 180, ca = Math.cos(a) * sc, sa = Math.sin(a) * sc;
        return { translate: `${(p.cx - (ca * p.cx - sa * p.cy)).toFixed(2)}px ${(p.cy - (sa * p.cx + ca * p.cy)).toFixed(2)}px`, rotate: `${rot.toFixed(3)}deg`, scale: sc.toFixed(4) };
      };
      const es: number[] = [];
      for (let e = 0; e < p.on; e += 40) es.push(e);
      es.push(p.on, p.life);
      const seam = D - p.t0;
      fr.push([p.t0, N]);
      for (const e of es) if (e < seam) fr.push([p.t0 + e, at(e)]); else fr.push([p.t0 + e - D, at(e)]);
      if (seam < p.life) { head = tail = at(seam); fr.push([p.t0 + p.life - D, N]); } else fr.push([p.t0 + p.life, N]);
    }
    fr.sort((a, b) => a[0] - b[0]);
    return [{ offset: 0, ...head }, ...fr.map(([ms, k]) => ({ offset: ms / D, ...k })), { offset: 1, ...tail }];
  };
  // a curl's live windows in ms: two when it spans the seam
  const wins = () => curls.flatMap((p): [number, number][] => (p.t0 + p.life > D ? [[0, p.t0 + p.life - D], [p.t0, D]] : [[p.t0, p.t0 + p.life]])).sort((a, b) => a[0] - b[0]);
  // a step track: `on` inside the windows, `off` outside, the same value on both sides of the seam
  const steps = (prop: string, on: string, off: string) => {
    const w = wins(), kf: Keyframe[] = w.length && w[0][0] === 0 ? [] : [{ offset: 0, [prop]: off }];
    for (const [a, b] of w) {
      if (a > 0) kf.push({ offset: a / D, [prop]: off }, { offset: a / D, [prop]: on }); else kf.push({ offset: 0, [prop]: on });
      if (b < D) kf.push({ offset: b / D, [prop]: on }, { offset: b / D, [prop]: off }); else kf.push({ offset: 1, [prop]: on });
    }
    if (!w.length || w[w.length - 1][1] < D) kf.push({ offset: 1, [prop]: off });
    return kf;
  };
  const memo = new WeakMap<Element, Record<string, string>>();
  const set = (el: Element, k: string, v: string) => {
    let m = memo.get(el);
    if (!m) memo.set(el, (m = {}));
    if (m[k] !== v) { m[k] = v; el.setAttribute(k, v); }
  };
  // the curl: its visible stretch as the dash of a round-capped stroke, finished at each end (see `End`): a fade is a
  // stroke of its own over the fade's length, its gradient moved with that end each frame (so a retreating tail keeps its
  // fade); a flick is the glyph, scaled in over the first 1.5 widths (it grows from a round dot) and with the band's width
  const glyph = (g: SVGGElement, p: Built, s: number, back: boolean, k: number) => {
    const [hx, hy, htx, hty] = at(p, s), ang = (Math.atan2(hty, htx) * 180) / Math.PI + (back ? 180 : 0);
    set(g, 'transform', `translate(${f1(hx)} ${f1(hy)}) rotate(${f1(ang)}) scale(${k.toFixed(3)} ${(k * p.side).toFixed(3)})`);
  };
  const dash = (el: Element, a: number, b: number) => {
    const on = b - a >= 0.5;
    set(el, 'visibility', on ? 'inherit' : 'hidden');
    if (on) { set(el, 'stroke-dasharray', `${f1(b - a)} 100000`); set(el, 'stroke-dashoffset', f1(-a)); }
  };
  const axis = (g: Element, p: Built, a: number, b: number) => {
    const [ax, ay] = at(p, a), [bx, by] = at(p, b);
    set(g, 'x1', f1(ax)); set(g, 'y1', f1(ay)); set(g, 'x2', f1(bx)); set(g, 'y2', f1(by));
  };
  const paint = (l: Layer, p: Built, pieces: Run[], wk: number) => {
    const live = pieces.length > 0;
    if (live !== l.on) { l.g.setAttribute('visibility', live ? 'visible' : 'hidden'); l.on = live; }
    if (!live) return;
    const [s0, s1] = pieces[0];
    let b0 = s0, b1 = s1;
    if (l.tail && l.tg) { b0 = Math.max(s0, Math.min(s1, s0 + p.F) - 1); axis(l.tg, p, s0, s0 + p.F); dash(l.tail, s0, Math.min(s1, s0 + p.F)); }
    if (l.head && l.hg) { b1 = Math.max(b0, s1 - p.F); axis(l.hg, p, s1 - p.F, s1); dash(l.head, Math.max(s0, s1 - p.F), s1); }
    dash(l.body, b0, b1);
    const k = p.w * wk * sstep((s1 - s0) / (1.5 * p.w));
    set(l.tip, 'visibility', p.end === 'flick' ? 'inherit' : 'hidden');
    if (p.end === 'flick') glyph(l.tip, p, s1, false, k);
    set(l.tip0, 'visibility', p.start === 'flick' ? 'inherit' : 'hidden');
    if (p.start === 'flick') glyph(l.tip0, p, s0, true, k);
  };

  // loop ms until the frame loop is needed again: 0 within MARGIN of a live curl (either side), else the time to the next
  // curl's start less MARGIN
  const MARGIN = 300;
  const wait = (t: number) => {
    let w = Infinity;
    for (const p of curls) { const s = (((t - p.t0 + MARGIN) % D) + D) % D; if (s < p.life + 2 * MARGIN) return 0; w = Math.min(w, D - s); }
    return w;
  };
  const tick = () => {
    raf = 0; clearTimeout(timer); timer = 0;
    if (!seen || !clock) return;
    const ct = clock.currentTime;
    let t = 0;
    if (ct !== null) { t = ((Number(ct) % D) + D) % D; const f = fresh && Number(ct) < D, k = f ? -1 - t : t; if (k !== last) { last = k; draw(t, f); } }
    const r = clock.playbackRate, w = ct !== null && clock.playState === 'running' && r > 0 ? wait(t) : 0;
    if (w <= 0) raf = requestAnimationFrame(tick);
    else timer = window.setTimeout(tick, Math.min(250, w / r)); // (≤ 250 ms: a seek while playing is picked up soon)
  };
  const kick = () => { if (seen && clock && !raf) { clearTimeout(timer); timer = 0; raf = requestAnimationFrame(tick); } };
  // (the last entry of a batch, and the box measured now: a batch can still carry the state from before the scroll)
  const onScreen = () => { const r = plate.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting || onScreen(); kick(); }).observe(plate);

  const clear = () => {
    clock = null; curls = []; last = -1; clearTimeout(timer); timer = 0;
    svg.replaceChildren(); box.remove();
  };

  /**
   * Build the curls for a new timeline. `list` is the slot's new (idle) track list, seeked to `keep`: a curl measures its
   * device by seeking the tracks that move it (in this one task, so nothing paints in between) and puts them back to
   * `keep`; the clock and the layer's tracks join the list.
   */
  const build = (list: Animation[], keep: number, loop: number, defs: RibbonCurl[]) => {
    clear();
    const pr = plate.getBoundingClientRect(), PW = plate.clientWidth, PH = plate.clientHeight, nar = PH > PW;
    if (!defs.length || !PW || !PH) return;
    // (only a timeline that starts at 0 is the first play; a rebuild mid-loop (resize) keeps the carried curl)
    fresh = keep === 0;
    D = loop;
    svg.setAttribute('viewBox', `0 0 ${PW} ${PH}`);
    plate.prepend(box);
    const objs = defs.flatMap((c) => [c.el, c.pin]).filter((o): o is Element => !!o);
    const rel = list.filter((a) => { const t = (a.effect as KeyframeEffect | null)?.target; return !!t && objs.some((o) => t === o || t.contains(o)); });
    const boxAt = (t: number, el: Element) => { rel.forEach((a) => (a.currentTime = t)); const r = el.getBoundingClientRect(); return [r.left - pr.left, r.top - pr.top, r.width, r.height]; };
    // its band: 7.5 % of the plate's height (author: like the marketing assets' ribbons), 6.2 % at 4:5 (a band plus air fits
    // a phone's margin)
    const W = (nar ? 0.062 : 0.075) * PH;
    const warn: string[] = [];
    let prev = -1;
    const order = [...defs].sort((a, b) => a.t0 - b.t0);
    for (const [k, c] of order.entries()) {
      const S = SHAPES[c.shape];
      if (!S) { warn.push(`unknown shape ${c.shape}`); continue; }
      if (c.t0 < prev) { warn.push(`${c.shape} at ${c.t0} overlaps the curl before it: dropped`); continue; } // (never two at once)
      const u = (W / S.w) * (S.big ?? 1) * (c.size ?? 1);
      // its timing: drawn on at SPEED bands a second (its length is the shape's, scaled); the hold gives way to keep GAP
      // before the next curl (across the seam too) and the loop's end; a curl that still doesn't fit is dropped
      const on = c.on ?? Math.round(Math.min(ON_MAX, Math.max(ON_MIN, ((sample(S.d, 4).L * u) / W / SPEED) * 1000)));
      // (the last curl may span the seam: its end then keeps GAP before the first one's start in the next cycle)
      const next = k + 1 < order.length ? order[k + 1].t0 : D + order[0].t0, out = c.out ?? OUT, room = next - GAP - c.t0 - on - out;
      const hold = Math.min(Math.max(350, c.hold ?? HOLD), room), life = on + hold + out;
      if (!(c.t0 >= 0 && c.t0 < D) || !(hold >= 350)) { warn.push(`${c.shape} at ${c.t0} has no room (hold ${Math.round(hold)} ms): dropped`); continue; }
      prev = c.t0 + life;
      const mt = c.measureAt ?? c.t0 + on;
      // the target point, and the shape's point that sits on it
      let tx: number, ty: number;
      let an: [number, number] = [S.box[0] / 2, S.box[1] / 2];
      if (c.pin && S.pin) { const [bx, by, bw] = boxAt(mt, c.pin); [tx, ty] = [bx + bw, by]; an = S.pin; }
      else if (c.plate) [tx, ty] = [PW * c.plate[0], PH * c.plate[1]];
      else { const [bx, by, bw, bh] = boxAt(mt, c.el); [tx, ty] = [bx + bw * (0.5 + (c.dx ?? 0)), by + bh * (0.5 + (c.dy ?? 0))]; }
      if (c.anchor === 'start') { const m = S.d.match(/-?\d*\.?\d+/g)!; an = [+m[0], +m[1]]; } else if (c.anchor) an = c.anchor;
      const fx = c.flip ? -1 : 1, a = ((c.rot ?? 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
      const R = (x: number, y: number): [number, number] => { const X = (x - S.box[0] / 2) * fx, Y = y - S.box[1] / 2; return [(X * ca - Y * sa) * u, (X * sa + Y * ca) * u]; };
      const [ax, ay] = R(an[0], an[1]), cx = tx - ax, cy = ty - ay;
      const P = (x: number, y: number): [number, number] => { const [X, Y] = R(x, y); return [cx + X, cy + Y]; };
      let i = 0, px = 0;
      const d = S.d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (m) => { if (i++ % 2 === 0) { px = +m; return ''; } const [x, y] = P(px, +m); return ` ${f1(x)} ${f1(y)} `; }).replace(/\s+/g, ' ');
      const { L, n, pts } = sample(d, 2);
      // the ends (ROUND5C.md §2): a fade runs over F = clamp(0.14 L, 2.5, 5 bands), smoothstep, the band's green to
      // transparent; a flick is the glyph (`side` −1 mirrors it), its drop placed by the glyph's rule at the path's end
      const start = S.start ?? 'fade', end = S.end ?? 'flick', side = S.side ?? 1, gl = GLYPHS[S.glyph ?? 'drip'], F = Math.min(5 * W, Math.max(2.5 * W, 0.14 * L));
      const ramp = (rev: boolean) => [0, 0.25, 0.5, 0.75, 1].map((o) => `<stop offset="${o}" stop-color="${GREEN}" stop-opacity="${(rev ? 1 - sstep(o) : sstep(o)).toFixed(3)}"/>`).join('');
      const st = (cls: string, stroke: string) => `<path class="${cls}" fill="none" stroke="${stroke}" stroke-width="${f1(W)}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
      const body = (id: string) => {
        const fs = start === 'fade', fe = end === 'fade';
        return `${fs ? `<linearGradient class="rb-tg" id="${id}t" gradientUnits="userSpaceOnUse">${ramp(false)}</linearGradient>` : ''}${fe ? `<linearGradient class="rb-hg" id="${id}h" gradientUnits="userSpaceOnUse">${ramp(true)}</linearGradient>` : ''}`
          + `<g>${st('rb-b', GREEN)}${fs ? st('rb-p', `url(#${id}t)`) : ''}${fe ? st('rb-h', `url(#${id}h)`) : ''}<g class="rb-t" fill="${GREEN}"><path d="${gl.d}"/></g><g class="rb-t0" fill="${GREEN}"><path d="${gl.d}"/></g></g>`;
      };
      const layer = (gg: SVGGElement): Layer => {
        const inner = gg.querySelector(':scope > g') as SVGGElement;
        return { g: gg, inner, body: inner.querySelector('.rb-b') as SVGPathElement, tail: inner.querySelector('.rb-p'), tg: gg.querySelector(':scope > .rb-tg'), head: inner.querySelector('.rb-h'), hg: gg.querySelector(':scope > .rb-hg'), tip: inner.querySelector('.rb-t') as SVGGElement, tip0: inner.querySelector('.rb-t0') as SVGGElement, on: false };
      };
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('visibility', 'hidden'); g.innerHTML = body(`rbg${++uid}`); svg.append(g);
      // the flick's drop, by the glyph's rule at the path's end: on the back layer
      let dot: SVGCircleElement | null = null;
      if (end === 'flick') {
        const ex = pts[n * 2], ey = pts[n * 2 + 1], hl = Math.hypot(ex - pts[n * 2 - 2], ey - pts[n * 2 - 1]) || 1, hx = (ex - pts[n * 2 - 2]) / hl, hy = (ey - pts[n * 2 - 1]) / hl;
        const { along, side: sd, r } = gl.dot, dx = ex + W * (along * hx - sd * side * hy), dy = ey + W * (along * hy + sd * side * hx);
        dot = document.createElementNS(NS, 'circle'); dot.setAttribute('class', 'rb-t');
        dot.setAttribute('cx', f1(dx)); dot.setAttribute('cy', f1(dy)); dot.setAttribute('r', f1(r * W)); dot.setAttribute('fill', GREEN); dot.setAttribute('visibility', 'hidden');
        svg.append(dot);
      }
      curls.push({ layer: layer(g), t0: c.t0, on, hold, out, life, w: W, L, n, pts, cx, cy, dir: fx, start, end, side, F, dot, shape: c.shape, sw: f1(W), bo: '1' });
    }
    rel.forEach((x) => (x.currentTime = keep));
    // (dev) never two at once, ≥ 1.5 s between one curl's end and the next one's start (across the seam too)
    if (import.meta.env.DEV) curls.forEach((p, k) => { const q = curls[(k + 1) % curls.length], gap = q.t0 + (k + 1 === curls.length ? D : 0) - (p.t0 + p.life); if (curls.length > 1 && gap < 1500) warn.push(`ribbon gap ${Math.round(gap)} ms after ${p.shape} (t0 ${p.t0})`); });
    const track = (el: Element, k: Keyframe[]) => { const an = new Animation(new KeyframeEffect(el, lean(k), { duration: D, iterations: Infinity, fill: 'both' }), document.timeline); an.currentTime = keep; list.push(an); return an; };
    track(box, turnKf());
    // the layer's opacity, the clock: 1 from a curl's start to its end, 0 from there until the next curl's start (0 at 0
    // and D, unless a curl spans the seam). The compositor runs this track a frame or two ahead of the main thread that
    // hides the drawing: an opacity back at 1 at the curl's end showed the last drawn frame again (the end-of-exit blink,
    // round 5c review). (Was a `visibility` step track as well: the same pixels, but it ran on the main thread every frame.)
    if (curls.length) { clock = track(box, steps('opacity', '1', '0')); box.style.visibility = 'visible'; }
    if (import.meta.env.DEV) {
      warn.forEach((w) => console.warn(`[ribbon] ${w}`));
      // (dev, QA) the curls, and 60 points of each centre line as drawn now (plate px), for the visible-share gate
      const pt = (k: number, m = 60) => {
        const path = curls[k].layer.body, M = path.getScreenCTM()!, Lp = path.getTotalLength(), r = plate.getBoundingClientRect();
        return Array.from({ length: m }, (_, j) => { const pp = path.getPointAtLength((Lp * (j + 0.5)) / m), q = new DOMPoint(pp.x, pp.y).matrixTransform(M); return [+(q.x - r.left).toFixed(1), +(q.y - r.top).toFixed(1)]; });
      };
      (plate as HTMLElement & { __rb?: unknown }).__rb = { W, D, passes: curls.map((p) => ({ t0: p.t0, dur: p.life, on: p.on, hold: p.hold, shape: p.shape, at: [Math.round(p.cx), Math.round(p.cy)], dot: p.dot && [+p.dot.getAttribute('cx')!, +p.dot.getAttribute('cy')!, +p.dot.getAttribute('r')!] })), pts: pt };
    }
    kick();
  };

  return { build, clear };
}
