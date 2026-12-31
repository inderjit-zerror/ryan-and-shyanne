/*
 * The flower field that opens the home page — every flower's place in the design's
 * 1440 × 1018 frame, back to front (later ones paint over earlier ones).
 *
 *   x, y, width  the unrotated image's box, in frame px (HomeFlowerField turns them into %)
 *   intrinsic    pixel size of the file in public/images/home/flowers/
 *   rotate/flip  how the designer turned it: degrees clockwise, mirrored first when flip is set
 *   at           when it leaves as the page scrolls: 0 = first … 1 = last
 *   drift, turn  how it moves while leaving: % of its own size, and degrees
 *   bloom        delay, in ms, of its entrance when the page loads
 */
export const FIELD = { width: 1440, height: 1018 };

/** Share of the landing's runway over which the flowers' cues (`at`) are spread, and how long each one takes */
export const FADE_SPREAD = 0.56;
export const FADE_LENGTH = 0.3;

// prettier-ignore
export const flowers = [
  { id: "flower-20-1", src: "/images/home/flowers/flower-20.webp", intrinsic: [1126, 1219], x: 1102.6, y: -77.9, width: 469.1, at: 0.13, drift: [5.9, -3.2], turn: -2.4, bloom: 592 },
  { id: "flower-09-2", src: "/images/home/flowers/flower-09.webp", intrinsic: [914, 872], x: 239.1, y: 714.4, width: 380.8, at: 1.0, drift: [-3.8, 5.0], turn: -4.5, bloom: 489 },
  { id: "flower-20-3", src: "/images/home/flowers/flower-20.webp", intrinsic: [1126, 1219], x: 254.8, y: -193.8, width: 356.7, at: 0.734, drift: [-4.8, -8.6], turn: 5.0, bloom: 391 },
  { id: "flower-13-4", src: "/images/home/flowers/flower-13.webp", intrinsic: [861, 700], x: -53.2, y: -104.8, width: 330.9, rotate: 46.5, at: 0.371, drift: [-4.3, -3.4], turn: -2.7, bloom: 559 },
  { id: "flower-21-5", src: "/images/home/flowers/flower-21.webp", intrinsic: [889, 928], x: 1219.9, y: 380.9, width: 341.7, at: 0.359, drift: [6.2, 0.5], turn: 5.8, bloom: 93 },
  { id: "flower-12-6", src: "/images/home/flowers/flower-12.webp", intrinsic: [730, 778], x: 640.6, y: 892.8, width: 280.5, rotate: 55.0, at: 0.365, drift: [0.9, 7.7], turn: 3.3, bloom: 492 },
  { id: "flower-26-7", src: "/images/home/flowers/flower-26.webp", intrinsic: [1320, 1303], x: -97.1, y: 107.4, width: 389.8, at: 0.939, drift: [-7.7, -2.6], turn: -4.9, bloom: 644 },
  { id: "flower-32-8", src: "/images/home/flowers/flower-32.webp", intrinsic: [1149, 836], x: -203.4, y: 669.5, width: 441.5, rotate: 45.0, at: 0.681, drift: [-5.8, 2.7], turn: 3.4, bloom: 19 },
  { id: "flower-07-9", src: "/images/home/flowers/flower-07.webp", intrinsic: [790, 706], x: 1196.9, y: 674.8, width: 303.7, at: 0.196, drift: [5.2, 2.5], turn: 6.2, bloom: 66 },
  { id: "flower-22-10", src: "/images/home/flowers/flower-22.webp", intrinsic: [1215, 1573], x: 797.9, y: 572.3, width: 484.4, at: 0.0, drift: [4.4, 5.1], turn: 2.7, bloom: 42 },
  { id: "flower-30-11", src: "/images/home/flowers/flower-30.webp", intrinsic: [915, 984], x: 504.2, y: 311.3, width: 351.8, at: 0.762, drift: [-9.3, -2.0], turn: -5.6, bloom: 43 },
  { id: "flower-42-12", src: "/images/home/flowers/flower-42.webp", intrinsic: [1265, 1435], x: 537.2, y: -77.0, width: 278.8, rotate: 102.5, at: 0.387, drift: [-1.0, -10.2], turn: 5.7, bloom: 107 },
  { id: "flower-23-13", src: "/images/home/flowers/flower-23.webp", intrinsic: [1203, 1557], x: 247.6, y: -47.9, width: 462.4, rotate: 270.0, at: 0.662, drift: [-4.5, -4.8], turn: -1.1, bloom: 187 },
  { id: "flower-16-14", src: "/images/home/flowers/flower-16.webp", intrinsic: [912, 758], x: 785.2, y: -65.0, width: 370.9, at: 0.447, drift: [4.0, -6.6], turn: -2.8, bloom: 376 },
  { id: "flower-42-15", src: "/images/home/flowers/flower-42.webp", intrinsic: [1265, 1435], x: 644.9, y: 26.9, width: 486.4, rotate: 157.5, at: 0.069, drift: [5.5, -6.7], turn: -3.9, bloom: 488 },
  { id: "flower-18-16", src: "/images/home/flowers/flower-18.webp", intrinsic: [440, 582], x: 1083.8, y: 335.8, width: 169.1, at: 0.501, drift: [8.2, -1.1], turn: 5.8, bloom: 206 },
  { id: "flower-41-17", src: "/images/home/flowers/flower-41.webp", intrinsic: [1057, 629], x: 641.4, y: 271.0, width: 406.3, rotate: 25.0, at: 0.163, drift: [4.7, -4.5], turn: 4.1, bloom: 324 },
  { id: "flower-08-18", src: "/images/home/flowers/flower-08.webp", intrinsic: [643, 552], x: 113.2, y: 607.4, width: 247.3, rotate: 270.0, at: 0.915, drift: [-8.9, 3.8], turn: 6.4, bloom: 139 },
  { id: "flower-11-19", src: "/images/home/flowers/flower-11.webp", intrinsic: [610, 724], x: 198.6, y: 421.6, width: 234.4, at: 0.029, drift: [-5.3, 0.7], turn: 3.2, bloom: 494 },
  { id: "flower-41-20", src: "/images/home/flowers/flower-41.webp", intrinsic: [1057, 629], x: 912.4, y: 443.0, width: 368.5, rotate: 345.0, at: 0.085, drift: [8.9, 1.0], turn: -4.9, bloom: 365 },
  { id: "flower-14-21", src: "/images/home/flowers/flower-14.webp", intrinsic: [354, 412], x: 833.2, y: 507.0, width: 135.8, at: 0.798, drift: [4.8, 2.1], turn: -3.5, bloom: 202 },
  { id: "flower-19-22", src: "/images/home/flowers/flower-19.webp", intrinsic: [374, 603], x: -10.3, y: 498.3, width: 162.6, rotate: 95.0, at: 0.665, drift: [-8.0, 1.5], turn: 3.4, bloom: 140 },
  { id: "flower-24-23", src: "/images/home/flowers/flower-24.webp", intrinsic: [739, 744], x: 550.4, y: 759.4, width: 284.2, at: 0.335, drift: [-0.6, 8.9], turn: -4.7, bloom: 396 },
  { id: "flower-26-24", src: "/images/home/flowers/flower-26.webp", intrinsic: [1320, 1303], x: 325.7, y: 385.4, width: 507.6, at: 0.691, drift: [-4.1, 3.7], turn: 6.0, bloom: 621 },
  { id: "flower-29-25", src: "/images/home/flowers/flower-29.webp", intrinsic: [1073, 655], x: 550.7, y: 569.9, width: 444.4, rotate: 275.0, at: 0.491, drift: [1.9, 6.9], turn: 1.9, bloom: 42 },
  { id: "flower-14-26", src: "/images/home/flowers/flower-14.webp", intrinsic: [354, 412], x: 133.6, y: 193.0, width: 113.9, at: 0.804, drift: [-7.1, -3.3], turn: 5.6, bloom: 370 },
  { id: "flower-41-27", src: "/images/home/flowers/flower-41.webp", intrinsic: [1057, 629], x: 1252.2, y: 887.9, width: 282.9, rotate: 80.0, at: 0.114, drift: [4.7, 3.2], turn: -6.1, bloom: 538 },
  { id: "flower-26-32", src: "/images/home/flowers/flower-26.webp", intrinsic: [1320, 1303], x: 46, y: 919, width: 507.6, at: 0.55, drift: [-3.2, 7.4], turn: 3.8, bloom: 260 },
  { id: "flower-37-28", src: "/images/home/flowers/flower-37.webp", intrinsic: [749, 525], x: 62.5, y: 790.8, width: 287.9, at: 0.724, drift: [-6.4, 4.8], turn: -4.1, bloom: 425 },
  { id: "flower-17-29", src: "/images/home/flowers/flower-17.webp", intrinsic: [397, 270], x: -19.0, y: 421.3, width: 152.4, at: 0.874, drift: [-6.7, -0.4], turn: 1.9, bloom: 296 },
  { id: "flower-15-30", src: "/images/home/flowers/flower-15.webp", intrinsic: [251, 310], x: 1173.1, y: 930.1, width: 96.3, at: 0.576, drift: [5.8, 5.6], turn: -3.4, bloom: 310 },
  { id: "flower-01-31", src: "/images/home/flowers/flower-01.webp", intrinsic: [227, 146], x: -14.7, y: 972.2, width: 87.3, at: 0.369, drift: [-6.4, 4.6], turn: -1.8, bloom: 412 },
];
