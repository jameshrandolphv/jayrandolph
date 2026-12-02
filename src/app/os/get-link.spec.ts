import { beforeAll, describe, expect, it } from 'vitest';
import { GET_SLUGS, getLinkTarget, MOBILE_GAMES, storePlatformOf } from './mobile-games';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 musical_ly_37.0.0';
const IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const WINDOWS = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// The specs run in Node, but the project has no Node typings, so fs is typed here.
const FS_MODULE = 'node:fs';
let indexScript = '';
beforeAll(async () => {
  const fs = (await import(/* @vite-ignore */ FS_MODULE)) as { readFileSync(path: string, encoding: 'utf8'): string };
  indexScript = /<script>([\s\S]*?)<\/script>/.exec(fs.readFileSync('src/index.html', 'utf8'))![1];
});

/** Runs index.html's /get/ script for a path and device, returning where it sends the page (null if it stays). */
function runIndexScript(path: string, userAgent: string, maxTouchPoints: number): string | null {
  let went: string | null = null;
  const location = { pathname: path, replace: (url: string) => (went = url) };
  new Function('location', 'navigator', indexScript)(location, { userAgent, maxTouchPoints });
  return went;
}

describe('/get/ store links', () => {
  it('tells iPhones, iPads (which say Macintosh), Android and desktops apart', () => {
    expect(storePlatformOf(IPHONE, 5)).toBe('ios');
    expect(storePlatformOf(IPAD, 5)).toBe('ios');
    expect(storePlatformOf(ANDROID, 5)).toBe('android');
    expect(storePlatformOf(IPAD, 0)).toBeNull(); // a Mac
    expect(storePlatformOf(WINDOWS, 0)).toBeNull();
  });

  it('sends phones to the store and desktops to the game folder', () => {
    expect(getLinkTarget('moon-buggies', IPHONE, 5)).toEqual({ store: MOBILE_GAMES[2].ios.url });
    expect(getLinkTarget('chaos-park', ANDROID, 5)).toEqual({ store: MOBILE_GAMES[0].android.url });
    expect(getLinkTarget('crash-crossing', WINDOWS, 0)).toEqual({ folder: 'mobile-games/crash-crossing' });
    expect(getLinkTarget('nope', IPHONE, 5)).toBeNull();
  });

  it('has a slug for every game', () => {
    expect(new Set(Object.values(GET_SLUGS))).toEqual(new Set(MOBILE_GAMES.map((g) => g.id)));
  });

  it("index.html's early redirect matches the site's table for every slug and device", () => {
    for (const slug of Object.keys(GET_SLUGS)) {
      for (const [ua, touch] of [[IPHONE, 5], [IPAD, 5], [ANDROID, 5], [IPAD, 0], [WINDOWS, 0]] as const) {
        expect(runIndexScript(`/get/${slug}`, ua, touch), `${slug} ${ua}`).toBe(getLinkTarget(slug, ua, touch)?.store ?? null);
        expect(runIndexScript(`/get/${slug}/`, ua, touch)).toBe(getLinkTarget(slug, ua, touch)?.store ?? null);
      }
    }
    expect(runIndexScript('/get/nope', IPHONE, 5)).toBeNull();
    expect(runIndexScript('/get/toString', IPHONE, 5)).toBeNull();
    expect(runIndexScript('/mobile-games/chaos-park', IPHONE, 5)).toBeNull();
  });
});
