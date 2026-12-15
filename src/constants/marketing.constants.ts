export type MarketImage = {
  readonly src: string;
  readonly srcSet: string;
};

const unsplash = (photoId: string, width: number) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=78`;

function marketImage(photoId: string, widths: readonly number[]): MarketImage {
  const srcWidth = widths[widths.length - 1] ?? 1600;
  return {
    src: unsplash(photoId, srcWidth),
    srcSet: widths.map((width) => `${unsplash(photoId, width)} ${width}w`).join(", "),
  };
}

export const MARKET_IMAGES = {
  hero: marketImage("photo-1523240795612-9a054b0db644", [640, 960, 1280, 1600, 2000]),
  quad: marketImage("photo-1541339907198-e08756dedf3f", [640, 960, 1280, 1800]),
  books: marketImage("photo-1497633762265-9d179a990aa6", [360, 540, 720, 900]),
  laptop: marketImage("photo-1517336714731-489689fd1ca8", [360, 540, 720, 900]),
  headphones: marketImage("photo-1505740420928-5e560c06d30e", [128, 192, 256]),
  bike: marketImage("photo-1485965120184-e220f721d03e", [360, 540, 720, 900]),
  sofa: marketImage("photo-1555041469-a586c61ea9bc", [360, 540, 720, 900]),
  desk: marketImage("photo-1434030216411-0b793f4b4173", [128, 192, 256]),
  students: marketImage("photo-1522202176988-66273c2fd55f", [480, 720, 1080, 1400]),
  sneakers: marketImage("photo-1542291026-7eec264c27ff", [128, 192, 256]),
  auth: marketImage("photo-1523050854058-8df90110c9f1", [480, 720, 960, 1200]),
} as const;

export const MARKET_LANES = [
  {
    title: "Textbooks",
    query: "textbook",
    image: MARKET_IMAGES.books,
    caption: "Course books between semesters",
  },
  {
    title: "Electronics",
    query: "laptop",
    image: MARKET_IMAGES.laptop,
    caption: "Laptops, audio, and chargers",
  },
  {
    title: "Campus gear",
    query: "bike",
    image: MARKET_IMAGES.bike,
    caption: "Bikes, bags, and daily kit",
  },
  {
    title: "Dorm living",
    query: "desk",
    image: MARKET_IMAGES.sofa,
    caption: "Furniture for the next move",
  },
] as const;

export const POPULAR_SEARCHES = ["Textbooks", "Bike", "Headphones", "Desk"] as const;
