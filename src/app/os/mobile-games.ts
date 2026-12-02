export interface StoreListing {
  /** Store page; absent until the game is listed there, which shows the row disabled. */
  url?: string;
}

export interface MobileGameDef {
  /** Folder URL segment. */
  id: string;
  name: string;
  /** App icon shown beside each store row. */
  image: string;
  ios: StoreListing;
  android: StoreListing;
}

/** The Mobile Games folder: one subfolder per native game, each with its iOS and Android store rows. */
export const MOBILE_GAMES: readonly MobileGameDef[] = [
  {
    id: 'chaos-park',
    name: 'Chaos Park',
    image: '/icons/games/chaos-park.png',
    ios: { url: 'https://apps.apple.com/us/app/chaos-park/id6825083630' },
    android: { url: 'https://play.google.com/store/apps/details?id=com.jayrandolph.chaospark' },
  },
  {
    id: 'crash-crossing',
    name: 'Crash Crossing',
    image: '/icons/games/crash-crossing.png',
    ios: { url: 'https://apps.apple.com/us/app/crash-crossing/id6827704923' },
    android: { url: 'https://play.google.com/store/apps/details?id=com.jayrandolph.crashcrossing' },
  },
  {
    id: 'many-mini-moon-buggies',
    name: 'Many Mini Moon Buggies',
    image: '/icons/games/many-mini-moon-buggies.png',
    ios: { url: 'https://apps.apple.com/us/app/many-mini-moon-buggies/id6829101751' },
    android: { url: 'https://play.google.com/store/apps/details?id=com.jayrandolph.manyminimoonbuggies' },
  },
];

/** Store links for promotions: /get/<slug> opens the game's store on a phone, its Mobile Games folder elsewhere. */
export const GET_PATH = 'get';

/** Each /get/ slug and the game it opens; the short ones are what goes in videos and bios. */
export const GET_SLUGS: Readonly<Record<string, string>> = {
  'chaos-park': 'chaos-park',
  'crash-crossing': 'crash-crossing',
  'moon-buggies': 'many-mini-moon-buggies',
  'many-mini-moon-buggies': 'many-mini-moon-buggies',
};

export type StorePlatform = 'ios' | 'android';

/** Which store a device uses. iPads on iPadOS 13+ say "Macintosh", so a Mac with a touch screen counts as one. */
export function storePlatformOf(userAgent: string, maxTouchPoints: number): StorePlatform | null {
  if (/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(userAgent)) return 'android';
  return null;
}

/** Where a /get/ link goes: the store page on iOS or Android, otherwise the game's Mobile Games folder (null if no such game). */
export function getLinkTarget(slug: string, userAgent: string, maxTouchPoints: number): { store?: string; folder?: string } | null {
  const game = MOBILE_GAMES.find((g) => g.id === GET_SLUGS[slug]);
  if (!game) return null;
  const platform = storePlatformOf(userAgent, maxTouchPoints);
  const store = platform ? game[platform].url : undefined;
  return store ? { store } : { folder: `mobile-games/${game.id}` };
}
