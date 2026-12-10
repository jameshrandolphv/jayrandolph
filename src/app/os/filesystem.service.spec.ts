import { TestBed } from '@angular/core/testing';
import type { Route, UrlSegment } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { environment } from '../../environments/environment';
import type { AppDef } from './apps';
import { versionsFromReleases, type GitHubRelease } from './desktop-apps';
import { fsNodeExists } from './fs-page';
import { buildTree, FileSystemService, findApp, resolvePath, type PhotoManifest } from './filesystem.service';
import { hrefOf } from './node';

const apps: AppDef[] = [{ id: 'film-sim', name: 'Film Sim', icon: 'film', added: '2026-10-05', load: () => Promise.reject() }];

const manifest: PhotoManifest = {
  albums: [
    {
      id: 'iceland',
      title: 'Iceland',
      images: [
        { id: 'a', name: 'A', thumb: 'https://s3.example/iceland/thumbs/a.webp', src: 'https://s3.example/iceland/originals/a.jpg', width: 3, height: 2 },
        { id: 'b', name: 'B', thumb: 'https://s3.example/iceland/thumbs/b.webp', src: 'https://s3.example/iceland/originals/b.jpg', width: 2, height: 3 },
      ],
    },
  ],
};

describe('filesystem', () => {
  const root = buildTree(manifest, apps);

  it('puts Pictures, Documents, Mobile Games, Gameboy Games, Desktop Apps and a Web Apps folder on the desktop', () => {
    expect(root.children.map((c) => [c.kind, c.name])).toEqual([
      ['folder', 'Pictures'],
      ['folder', 'Documents'],
      ['folder', 'Mobile Games'],
      ['folder', 'Gameboy Games'],
      ['folder', 'Desktop Apps'],
      ['folder', 'Web Apps'],
    ]);
  });

  it('links each Game Boy game to its web version', () => {
    const row = resolvePath(root, ['gameboy-games', 'lost-screens']);
    expect(row).toMatchObject({
      kind: 'link',
      name: 'LOST SCREENS.gba',
      url: 'https://lostscreens.com/',
      image: '/icons/gameboy-games/lost-screens.png',
    });
  });

  it('lists each desktop app as version folders of Windows and Mac download rows', () => {
    const desktopApps = resolvePath(root, ['desktop-apps']);
    expect(desktopApps?.kind === 'folder' && desktopApps.children.map((c) => [c.kind, c.name])).toEqual([['folder', 'Planet F']]);
    const planetF = resolvePath(root, ['desktop-apps', 'planet-f']);
    expect(planetF?.kind === 'folder' && planetF.children.map((c) => [c.kind, c.name])).toEqual([['folder', 'alpha-1.0.0']]);
    const alpha = resolvePath(root, ['desktop-apps', 'planet-f', 'alpha-1.0.0']);
    expect(alpha).toMatchObject({ kind: 'folder', view: 'list' });
    expect(alpha?.kind === 'folder' && alpha.children.map((c) => [c.name, c.kind === 'link' && c.badge])).toEqual([
      ['Planet F.exe', 'windows'],
      ['Planet F.app', 'mac'],
    ]);
    const exe = resolvePath(root, ['desktop-apps', 'planet-f', 'alpha-1.0.0', 'planet-f-windows']);
    expect(exe).toMatchObject({ kind: 'link', download: true, image: '/icons/desktop-apps/planet-f.png' });
    expect(exe && hrefOf(exe)).toBe('https://github.com/jameshrandolphv/planet-f-release/releases/download/alpha-1.0.0/Planet.F.exe');
    const app = resolvePath(root, ['desktop-apps', 'planet-f', 'alpha-1.0.0', 'planet-f-mac']);
    expect(app && hrefOf(app)).toBe('https://github.com/jameshrandolphv/planet-f-release/releases/download/alpha-1.0.0/Planet.F.zip');

    const tree = buildTree(manifest, apps, undefined, undefined, [
      {
        id: 'planet-f',
        name: 'Planet F',
        image: '/icons/desktop-apps/planet-f.png',
        versions: [{ id: 'alpha-1.0.0', windows: { url: 'https://dl.example/Planet F.exe' }, mac: {} }],
      },
    ]);
    const linked = resolvePath(tree, ['desktop-apps', 'planet-f', 'alpha-1.0.0', 'planet-f-windows']);
    expect(linked && hrefOf(linked)).toBe('https://dl.example/Planet F.exe');
    const mac = resolvePath(tree, ['desktop-apps', 'planet-f', 'alpha-1.0.0', 'planet-f-mac']);
    expect(mac?.kind === 'link' && mac.url).toBeUndefined();
  });

  it('lists each mobile game as a folder of iOS and Android store rows', () => {
    const games = resolvePath(root, ['mobile-games']);
    expect(games?.kind === 'folder' && games.children.map((c) => [c.kind, c.name])).toEqual([
      ['folder', 'Chaos Park'],
      ['folder', 'Crash Crossing'],
      ['folder', 'Many Mini Moon Buggies'],
    ]);
    const park = resolvePath(root, ['mobile-games', 'chaos-park']);
    expect(park).toMatchObject({ kind: 'folder', view: 'list' });
    expect(park?.kind === 'folder' && park.children.map((c) => c.name)).toEqual(['Chaos Park (iOS)', 'Chaos Park (Android)']);

    const ios = resolvePath(root, ['mobile-games', 'chaos-park', 'chaos-park-ios']);
    expect(ios).toMatchObject({ kind: 'link', image: '/icons/games/chaos-park.png' });
    expect(ios && hrefOf(ios)).toBe('https://apps.apple.com/us/app/chaos-park/id6825083630');

    const android = resolvePath(root, ['mobile-games', 'chaos-park', 'chaos-park-android']);
    expect(android && hrefOf(android)).toBe('https://play.google.com/store/apps/details?id=com.jayrandolph.chaospark');

    const crashIos = resolvePath(root, ['mobile-games', 'crash-crossing', 'crash-crossing-ios']);
    expect(crashIos && hrefOf(crashIos)).toBe('https://apps.apple.com/us/app/crash-crossing/id6827704923');
    const crashAndroid = resolvePath(root, ['mobile-games', 'crash-crossing', 'crash-crossing-android']);
    expect(crashAndroid && hrefOf(crashAndroid)).toBe('https://play.google.com/store/apps/details?id=com.jayrandolph.crashcrossing');

    const buggiesIos = resolvePath(root, ['mobile-games', 'many-mini-moon-buggies', 'many-mini-moon-buggies-ios']);
    expect(buggiesIos && hrefOf(buggiesIos)).toBe('https://apps.apple.com/us/app/many-mini-moon-buggies/id6829101751');
    const buggiesAndroid = resolvePath(root, ['mobile-games', 'many-mini-moon-buggies', 'many-mini-moon-buggies-android']);
    expect(buggiesAndroid && hrefOf(buggiesAndroid)).toBe('https://play.google.com/store/apps/details?id=com.jayrandolph.manyminimoonbuggies');
    const buggies = resolvePath(root, ['mobile-games', 'many-mini-moon-buggies']);
    expect(buggies?.kind === 'folder' && buggies.children.map((c) => c.name)).toEqual([
      'Many Mini Moon Buggies (iOS)',
      'Many Mini Moon Buggies (Android)',
    ]);
  });

  it('keeps apps in Web Apps at their own top-level URLs', () => {
    expect(resolvePath(root, ['web-apps'])).toMatchObject({ kind: 'folder', children: [{ kind: 'app', name: 'Film Sim', path: 'film-sim' }] });
    expect(resolvePath(root, ['film-sim'])).toBeNull();
    expect(findApp(root, 'film-sim')).toMatchObject({ kind: 'app', name: 'Film Sim' });
    expect(findApp(root, 'nope')).toBeNull();
  });

  it('always has a Pictures folder, even without albums', () => {
    const empty = buildTree({ albums: [] }, apps);
    expect(resolvePath(empty, ['pictures'])).toMatchObject({ kind: 'folder', children: [] });
  });

  it('keeps documents in a top-level Documents folder, listed as rows, and opens them by path', () => {
    const docs = resolvePath(root, ['documents']);
    expect(docs).toMatchObject({ kind: 'folder', view: 'list' });
    expect(docs?.kind === 'folder' && docs.children.map((c) => c.name)).toEqual([
      'About.txt',
      'Chaos Park Privacy Policy.txt',
      'Chaos Park Support.txt',
      'Crash Crossing Privacy Policy.txt',
      'Crash Crossing Support.txt',
      'Many Mini Moon Buggies Privacy Policy.txt',
      'Many Mini Moon Buggies Support.txt',
      'Lost Screens Privacy Policy.txt',
      'Lost Screens Support.txt',
      'Marketing.txt',
      'DO NOT OPEN.txt',
    ]);
    expect(resolvePath(root, ['documents', 'do-not-open.txt'])).toMatchObject({
      kind: 'file',
      content: 'Why would you do that...',
    });
    expect(resolvePath(root, ['documents', 'about.txt'])).toMatchObject({
      kind: 'file',
      content: expect.stringMatching(/^I am a software engineer[\s\S]*more games to come!\n\n- Jay Randolph$/),
    });
  });

  it('opens the store pages from their documents', () => {
    const privacy = resolvePath(root, ['documents', 'chaos-park-privacy-policy.txt']);
    expect(privacy && hrefOf(privacy)).toBe('/chaos-park/privacy');
    const about = resolvePath(root, ['documents', 'about.txt']);
    expect(about && hrefOf(about)).toBe('/documents/about.txt');
  });

  it('hides the changelog from Documents but still opens it by path', () => {
    const changelog = resolvePath(root, ['documents', 'CHANGELOG.md']);
    expect(changelog?.kind === 'file' && changelog.content).toMatch(/1\.2\.0[\s\S]*1\.1\.0[\s\S]*1\.0\.0/);
  });

  it('resolves albums and images by path', () => {
    expect(resolvePath(root, ['pictures', 'iceland'])).toMatchObject({ kind: 'folder', name: 'Iceland' });
    expect(resolvePath(root, ['pictures', 'iceland', 'b'])).toMatchObject({
      kind: 'image',
      path: 'pictures/iceland/b',
      src: 'https://s3.example/iceland/originals/b.jpg',
    });
    expect(resolvePath(root, [])).toBe(root);
  });

  it('lists albums alphabetically regardless of manifest order', () => {
    const album = (title: string) => ({ id: title.toLowerCase(), title, images: [] });
    const tree = buildTree({ albums: [album('Zurich'), album('2026-09-09 Acros'), album('Iceland'), album('2026-09-01 Portra')] }, apps);
    const pictures = resolvePath(tree, ['pictures']);
    expect(pictures?.kind === 'folder' && pictures.children.map((c) => c.name)).toEqual([
      '2026-09-01 Portra',
      '2026-09-09 Acros',
      'Iceland',
      'Zurich',
    ]);
  });

  describe('nested albums', () => {
    const img = (id: string) => ({ id, name: id.toUpperCase(), thumb: `t/${id}`, src: `s/${id}`, width: 3, height: 2 });
    const album = (id: string, title: string, path: string[] | undefined, ...images: string[]) => ({
      id,
      title,
      ...(path ? { path } : {}),
      images: images.map(img),
    });
    const pictures = (albums: PhotoManifest['albums']) => {
      const node = resolvePath(buildTree({ albums }, apps), ['pictures']);
      if (node?.kind !== 'folder') throw new Error('no pictures folder');
      return node;
    };

    it('nests albums by folder path, creating image-less intermediate folders', () => {
      const tree = buildTree({ albums: [album('trip-day-1-deep', 'Deep', ['trip', 'Day 1', 'deep'], 'c')] }, apps);
      expect(resolvePath(tree, ['pictures', 'trip'])).toMatchObject({ kind: 'folder', name: 'Trip' });
      expect(resolvePath(tree, ['pictures', 'trip', 'day-1'])).toMatchObject({ kind: 'folder', name: 'Day 1' });
      expect(resolvePath(tree, ['pictures', 'trip', 'day-1', 'deep'])).toMatchObject({ kind: 'folder', name: 'Deep' });
      expect(resolvePath(tree, ['pictures', 'trip', 'day-1', 'deep', 'c'])).toMatchObject({
        kind: 'image',
        path: 'pictures/trip/day-1/deep/c',
      });
    });

    it('lets a folder be both an album and a parent, listing subfolders before photos', () => {
      const trip = resolvePath(
        buildTree({ albums: [album('trip', 'Italy 2026', ['trip'], 'a'), album('trip-day-1', 'Day 1', ['trip', 'Day 1'], 'b')] }, apps),
        ['pictures', 'trip'],
      );
      expect(trip).toMatchObject({ name: 'Italy 2026' });
      expect(trip?.kind === 'folder' && trip.children.map((c) => [c.kind, c.name])).toEqual([
        ['folder', 'Day 1'],
        ['image', 'A'],
      ]);
    });

    it('puts images from the upload root (empty path) directly in Pictures', () => {
      const tree = pictures([album('pics', 'Pics', [], 'r'), album('trip', 'Trip', ['trip'], 'a')]);
      expect(tree.children.map((c) => [c.kind, c.name])).toEqual([
        ['folder', 'Trip'],
        ['image', 'R'],
      ]);
    });

    it('keeps similarly named sibling folders separate with unique URL ids', () => {
      const tree = pictures([album('trip-day-1', 'Day 1', ['trip', 'Day 1'], 'a'), album('trip-day-1-2', 'Day One', ['trip', 'day-1'], 'b')]);
      const trip = tree.children[0];
      expect(trip.kind === 'folder' && trip.children.map((c) => [c.id, c.name])).toEqual([
        ['day-1', 'Day 1'],
        ['day-1-2', 'Day One'],
      ]);
    });

    it('avoids folder ids that collide with a photo in the same folder', () => {
      const trip = pictures([album('trip', 'Trip', ['trip'], 'sub'), album('trip-sub', 'Sub', ['trip', 'sub'], 'x')]).children[0];
      expect(trip.kind === 'folder' && trip.children.map((c) => [c.kind, c.id])).toEqual([
        ['folder', 'sub-2'],
        ['image', 'sub'],
      ]);
    });

    it('shows albums without a stored path as top-level folders under their id', () => {
      const tree = buildTree({ albums: [album('iceland', 'Iceland Trip', undefined, 'a')] }, apps);
      expect(resolvePath(tree, ['pictures', 'iceland'])).toMatchObject({ kind: 'folder', name: 'Iceland Trip' });
    });
  });

  it('returns null for unknown paths and for descending into leaves', () => {
    expect(resolvePath(root, ['nope'])).toBeNull();
    expect(resolvePath(root, ['pictures', 'iceland', 'a', 'x'])).toBeNull();
    expect(resolvePath(root, ['film-sim', 'x'])).toBeNull();
  });
});

describe('FileSystemService.load', () => {
  const albumsOf = (fs: FileSystemService) => {
    const pictures = fs.resolve(['pictures']);
    return pictures?.kind === 'folder' ? pictures.children.map((c) => c.name) : [];
  };
  const respond = (body: unknown, ok = true) => vi.fn().mockResolvedValue({ ok, json: () => Promise.resolve(body) });

  beforeEach(() => {
    vi.useFakeTimers();
    environment.photosApiUrl = 'https://api.example/';
  });

  afterEach(() => {
    environment.photosApiUrl = '';
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('builds the tree from the API and refreshes at half the URL lifetime', async () => {
    const fetchMock = respond({ ...manifest, expiresIn: 600 });
    vi.stubGlobal('fetch', fetchMock);
    const fs = new FileSystemService();

    await fs.load();
    expect(fetchMock).toHaveBeenCalledWith('https://api.example/albums', expect.anything());
    expect(albumsOf(fs)).toEqual(['Iceland']);

    await vi.advanceTimersByTimeAsync(299_000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(2_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('keeps the current library and retries when the API fails', async () => {
    const fs = new FileSystemService();
    vi.stubGlobal('fetch', respond(manifest));
    await fs.load();

    const failing = vi.fn().mockRejectedValue(new Error('offline'));
    vi.stubGlobal('fetch', failing);
    await vi.advanceTimersByTimeAsync(1_800_000);
    expect(failing).toHaveBeenCalledTimes(1);
    expect(albumsOf(fs)).toEqual(['Iceland']);

    await vi.advanceTimersByTimeAsync(60_000);
    expect(failing).toHaveBeenCalledTimes(2);
  });

  it('reports loading until the first request settles, and not again on refresh', async () => {
    let resolve!: (v: unknown) => void;
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise((r) => (resolve = r))));
    const fs = new FileSystemService();
    expect(fs.loading()).toBe(true);

    const pending = fs.load();
    expect(fs.loading()).toBe(true);
    resolve({ ok: true, json: () => Promise.resolve({ ...manifest, expiresIn: 600 }) });
    await pending;
    expect(fs.loading()).toBe(false);

    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => undefined)));
    await vi.advanceTimersByTimeAsync(301_000);
    expect(fs.loading()).toBe(false);
  });

  it('stops loading when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const fs = new FileSystemService();
    await fs.load();
    expect(fs.loading()).toBe(false);
  });

  it('is not loading when no URL is configured', () => {
    environment.photosApiUrl = '';
    expect(new FileSystemService().loading()).toBe(false);
  });

  it('matches photo deep links while loading, but unknown paths only once loaded', async () => {
    vi.stubGlobal('fetch', respond(manifest));
    const fs = TestBed.inject(FileSystemService);
    const matches = (...path: string[]) =>
      TestBed.runInInjectionContext(() =>
        fsNodeExists({} as Route, path.map((p) => ({ path: p }) as UrlSegment), undefined as never),
      );

    expect(matches('pictures', 'iceland', 'a')).toBe(true);
    expect(matches('nope')).toBe(false);

    await fs.load();
    expect(matches('pictures', 'iceland', 'a')).toBe(true);
    expect(matches('pictures', 'iceland', 'zzz')).toBe(false);
  });

  it('shows an empty library without calling the API when no URL is configured', async () => {
    environment.photosApiUrl = '';
    const fetchMock = respond(manifest);
    vi.stubGlobal('fetch', fetchMock);
    const fs = new FileSystemService();

    await fs.load();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(albumsOf(fs)).toEqual([]);
  });

  it('ignores a malformed response', async () => {
    vi.stubGlobal('fetch', respond({ nope: true }));
    const fs = new FileSystemService();
    await fs.load();
    expect(albumsOf(fs)).toEqual([]);
  });
});

describe('desktop app releases', () => {
  const asset = (name: string) => ({
    name,
    browser_download_url: `https://github.com/jameshrandolphv/planet-f-release/releases/download/x/${name}`,
  });
  const releases: GitHubRelease[] = [
    { tag_name: 'alpha-1.1.0', assets: [asset('Planet.F.exe'), asset('Planet.F.zip')] },
    { tag_name: 'alpha-1.0.5', draft: true, assets: [asset('Planet.F.exe')] },
    { tag_name: 'alpha-1.0.2', assets: [asset('Planet.F.dmg')] },
    { tag_name: 'notes-only', assets: [asset('notes.txt')] },
    { tag_name: 'alpha-1.0.0', assets: [asset('Planet.F.EXE'), asset('Planet.F.zip')] },
  ];
  const versionNames = (fs: FileSystemService) => {
    const app = fs.resolve(['desktop-apps', 'planet-f']);
    return app?.kind === 'folder' ? app.children.map((c) => c.name) : [];
  };

  afterEach(() => vi.unstubAllGlobals());

  it('turns published releases with downloads into versions, newest first', () => {
    const versions = versionsFromReleases(releases);
    expect(versions.map((v) => v.id)).toEqual(['alpha-1.1.0', 'alpha-1.0.2', 'alpha-1.0.0']);
    expect(versions[0].windows.url).toMatch(/Planet\.F\.exe$/);
    expect(versions[0].mac.url).toMatch(/Planet\.F\.zip$/);
    expect(versions[1]).toMatchObject({ windows: { url: undefined }, mac: { url: expect.stringMatching(/\.dmg$/) } });
    expect(versions[2].windows.url).toMatch(/Planet\.F\.EXE$/);
  });

  it('lists the releases once the Desktop Apps folder is opened, fetching only once', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(releases) });
    vi.stubGlobal('fetch', fetchMock);
    const fs = TestBed.inject(FileSystemService);
    const matches = (...path: string[]) =>
      TestBed.runInInjectionContext(() =>
        fsNodeExists({} as Route, path.map((p) => ({ path: p }) as UrlSegment), undefined as never),
      );

    expect(versionNames(fs)).toEqual(['alpha-1.0.0']);
    expect(fetchMock).not.toHaveBeenCalled();

    // A deep link to a version not written in the code waits for the listing instead of failing.
    expect(matches('desktop-apps', 'planet-f', 'alpha-1.1.0')).toBe(true);
    expect(fs.releasesLoading()).toBe(true);
    await fs.loadReleases();
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.github.com/repos/jameshrandolphv/planet-f-release/releases?per_page=100',
      expect.anything(),
    );
    expect(versionNames(fs)).toEqual(['alpha-1.1.0', 'alpha-1.0.2', 'alpha-1.0.0']);
    const exe = fs.resolve(['desktop-apps', 'planet-f', 'alpha-1.1.0', 'planet-f-windows']);
    expect(exe && hrefOf(exe)).toMatch(/Planet\.F\.exe$/);
    expect(matches('desktop-apps', 'planet-f', 'nope')).toBe(false);

    matches('desktop-apps');
    await fs.loadReleases();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('keeps the written-in versions when GitHub fails or has no releases', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: () => Promise.resolve({}) }));
    const fs = new FileSystemService();
    await fs.loadReleases();
    expect(versionNames(fs)).toEqual(['alpha-1.0.0']);
    expect(fs.releasesLoading()).toBe(false);

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([]) }));
    const empty = new FileSystemService();
    await empty.loadReleases();
    expect(versionNames(empty)).toEqual(['alpha-1.0.0']);
  });
});
