/**
 * ALL IMAGES LIVE HERE.
 * These are royalty-free stand-ins (Pexels) styled to match the salon's palette.
 * To use the salon's own photos: put the files in `src/assets/` and replace the
 * value with `import photo from "../assets/photo.jpg"` (they get bundled automatically).
 */
const px = (id: number, w: number, h: number, ext: "jpeg" | "png" = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  // salon interiors
  heroNight: px(35844834, 2000, 1250, "png"),
  interiorA: px(7750114, 1600, 1000),
  interiorB: px(7750100, 1600, 1000),
  interiorC: px(7195801, 1600, 1000),
  interiorD: px(13068377, 1600, 1000),
  interiorE: px(7195800, 1600, 1000),

  // hair
  hair1: px(38651017, 900, 1250),
  hair2: px(38714663, 900, 1250),
  hair3: px(17740207, 900, 1250),
  hair4: px(16207701, 900, 1250),
  hair5: px(7440128, 900, 1250),
  hair6: px(14412247, 900, 1250),

  // skin
  skin1: px(5240818, 900, 1250),
  skin2: px(8740310, 900, 1250),
  skin3: px(7019463, 900, 1250),
  skin4: px(5069464, 900, 1250),
  skin5: px(7161668, 900, 1250),

  // nails
  nails1: px(34997574, 900, 1250),
  nails2: px(34997575, 900, 1250),
  nails3: px(34997566, 900, 1250),
  nails4: px(4677846, 900, 1250),
  nails5: px(34835304, 900, 1250),

  // makeup
  makeup1: px(37710473, 900, 1250),
  makeup2: px(20181205, 900, 1250),
  makeup3: px(35538643, 900, 1250),
  makeup4: px(19891850, 900, 1250),
  makeup5: px(17259708, 900, 1250),

  // grooming
  groom1: px(9992819, 900, 1250),
  groom2: px(4625648, 900, 1250),
  groom3: px(30891053, 900, 1250),
  groom4: px(3998402, 900, 1250),
  groom5: px(10024237, 900, 1250),

  // rain
  rain1: px(2797487, 1800, 1100),
  rain2: px(2792386, 1800, 1100),
  rain3: px(8731046, 1800, 1100),
};

export type Cat = "Hair" | "Skin" | "Nails" | "Makeup" | "Grooming" | "Salon";

export interface GalleryItem {
  src: string;
  cat: Cat;
  title: string;
  ratio: "tall" | "wide" | "square";
}

export const GALLERY: GalleryItem[] = [
  { src: IMG.hair1, cat: "Hair", title: "Caramel waves", ratio: "tall" },
  { src: IMG.interiorA, cat: "Salon", title: "The floor, softly lit", ratio: "wide" },
  { src: IMG.nails1, cat: "Nails", title: "French, finished", ratio: "tall" },
  { src: IMG.skin2, cat: "Skin", title: "Glow ritual", ratio: "tall" },
  { src: IMG.hair2, cat: "Hair", title: "Honey highlights", ratio: "tall" },
  { src: IMG.makeup1, cat: "Makeup", title: "Before the ceremony", ratio: "tall" },
  { src: IMG.groom1, cat: "Grooming", title: "Sharp and calm", ratio: "tall" },
  { src: IMG.interiorB, cat: "Salon", title: "Marble & warm light", ratio: "wide" },
  { src: IMG.nails4, cat: "Nails", title: "Careful hands", ratio: "tall" },
  { src: IMG.hair3, cat: "Hair", title: "Long and luminous", ratio: "tall" },
  { src: IMG.skin4, cat: "Skin", title: "Mask & rest", ratio: "tall" },
  { src: IMG.makeup3, cat: "Makeup", title: "The finishing touch", ratio: "tall" },
  { src: IMG.groom2, cat: "Grooming", title: "Fresh fade", ratio: "tall" },
  { src: IMG.interiorC, cat: "Salon", title: "Wash stations", ratio: "wide" },
  { src: IMG.hair4, cat: "Hair", title: "Soft chestnut", ratio: "tall" },
  { src: IMG.nails2, cat: "Nails", title: "Gold details", ratio: "tall" },
  { src: IMG.skin1, cat: "Skin", title: "Face massage", ratio: "tall" },
  { src: IMG.makeup2, cat: "Makeup", title: "Quiet focus", ratio: "tall" },
  { src: IMG.groom3, cat: "Grooming", title: "Monochrome cut", ratio: "tall" },
  { src: IMG.hair5, cat: "Hair", title: "Curls, combed", ratio: "tall" },
];

export interface Reel {
  title: string;
  tag: string;
  poster: string;
  /** Put your vertical video URL / path here (e.g. "/reels/balayage.mp4"). */
  src: string;
}

/**
 * REELS — the gallery's vertical video section.
 * Replace `src` with your own reel files (9:16 mp4). The first six below are
 * sample clips so the player can be previewed; swap or delete them freely.
 */
const v = (id: number, file: string) => `https://videos.pexels.com/video-files/${id}/${file}`;
export const REELS: Reel[] = [
  { title: "Colour in motion", tag: "Hair", poster: IMG.hair1, src: v(29586687, "12735071_2160_3840_25fps.mp4") },
  { title: "Blow-dry finish", tag: "Hair", poster: IMG.hair2, src: v(3997169, "3997169-uhd_2160_4096_25fps.mp4") },
  { title: "Styling session", tag: "Hair", poster: IMG.hair3, src: v(3997179, "3997179-uhd_2160_4096_25fps.mp4") },
  { title: "Curls & shine", tag: "Hair", poster: IMG.hair5, src: v(3997180, "3997180-uhd_2160_4096_25fps.mp4") },
  { title: "The final look", tag: "Hair", poster: IMG.hair4, src: v(3996904, "3996904-uhd_2160_4096_25fps.mp4") },
  { title: "Ready to step out", tag: "Hair", poster: IMG.hair6, src: v(3997182, "3997182-uhd_2160_4096_25fps.mp4") },
];
