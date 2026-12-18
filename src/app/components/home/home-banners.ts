/**
 * The banners the home page can show. One of them is picked at random on every visit.
 *
 * To add a banner:
 *  1. Export your cut-out photo as a transparent WebP, 1087 x 1446 px (the same size as the others), and put it in
 *     assets/images/.
 *  2. Add an entry below. `sky` is the gradient behind the photo: sample the colours of the sky in your photo at the
 *     top, the middle and the bottom of the visible part. `top` is the first colour of that gradient (it fills the
 *     text area on phones).
 *
 * Keep the sky light enough for the dark navy title: a very dark sky needs light text.
 */
export interface HomeBanner {
  image: string;
  alt: string;
  sky: string;
  top: string;
  /** Empty space above the photo, in % of the photo's height. Default 0. Negative moves/grows it up. */
  imageTop?: number;
  /** Empty space below the photo, in % of the photo's height. Default 0. Negative moves/grows it down. */
  imageBottom?: number;
  /** Fade the top edge of the photo into the sky on phones. Only needed for photos with a leftover background. */
  fadeTop?: boolean;
}

export const HOME_BANNERS: HomeBanner[] = [
  {
    image: "assets/images/runner-banner.webp",
    alt: "Raph running in the rain",
    sky: "linear-gradient(#cbd0dc 0%, #b0b6c2 43%, #b0b4c0 73%, #9ca3ae 93%)",
    top: "#cbd0dc",
    fadeTop: true,
  },
  {
    image: "assets/images/stretching-banner.webp",
    alt: "Raph stretching on a trail",
    // sky: "linear-gradient(#c9cf8a 0%, #a9b66e 30%, #86974f 65%, #6f8340 100%)",
    // top: "#c9cf8a",
    sky: "linear-gradient(#cbd0dc 0%, #b0b6c2 43%, #b0b4c0 73%, #9ca3ae 93%)",
    top: "#cbd0dc",
    imageTop: 10,
    imageBottom: 10,
  },
  {
    image: "assets/images/bulgarian-banner.webp",
    alt: "Raph doing a Bulgarian split squat",
    // sky: "linear-gradient(#c9cf8a 0%, #a9b66e 30%, #86974f 65%, #6f8340 100%)",
    // top: "#c9cf8a",
    sky: "linear-gradient(#cbd0dc 0%, #b0b6c2 43%, #b0b4c0 73%, #9ca3ae 93%)",
    top: "#cbd0dc",
    imageTop: 10,
    imageBottom: 10,
  },
  {
    image: "assets/images/running-pose-banner.webp",
    alt: "Raph doing a Bulgarian split squat",
    // sky: "linear-gradient(#c9cf8a 0%, #a9b66e 30%, #86974f 65%, #6f8340 100%)",
    // top: "#c9cf8a",
    sky: "linear-gradient(#cbd0dc 0%, #b0b6c2 43%, #b0b4c0 73%, #9ca3ae 93%)",
    top: "#cbd0dc",
    imageTop: 10,
    imageBottom: 3,
  },
];

const STORAGE_KEY = "activewithraph.banner";

/**
 * The banner of this visit. It lives in memory, so it stays the same while the visitor clicks through the site
 * (Angular never reloads the page) and is picked again when they use the browser's refresh button.
 */
let current: HomeBanner | undefined;

/** Random banner, but never the same one twice in a row for the same visitor. */
function pickRandom(): HomeBanner {
  if (HOME_BANNERS.length === 1) {
    return HOME_BANNERS[0];
  }

  let last = -1;
  try {
    last = Number(sessionStorage.getItem(STORAGE_KEY) ?? -1);
  } catch {
    /* storage can be unavailable (private mode): just pick at random */
  }

  let index = Math.floor(Math.random() * HOME_BANNERS.length);
  if (index === last) {
    index =
      (index + 1 + Math.floor(Math.random() * (HOME_BANNERS.length - 1))) %
      HOME_BANNERS.length;
  }

  try {
    sessionStorage.setItem(STORAGE_KEY, String(index));
  } catch {
    /* ignore */
  }
  return HOME_BANNERS[index];
}

/** The banner for this visit: picked on first call, the same one afterwards. */
export function pickBanner(): HomeBanner {
  if (!current) {
    current = pickRandom();
  }
  return current;
}

/**
 * Publishes the sky colours on <html>, so the menu and the header of every page use the same colours as the
 * home banner. Call it once when the app starts.
 */
export function applyBannerColors(): HomeBanner {
  const banner = pickBanner();
  const root = document.documentElement.style;
  root.setProperty("--banner-sky", banner.sky);
  root.setProperty("--banner-top", banner.top);
  return banner;
}
