import type { Routes } from '@angular/router';
import { APPS } from './os/apps';
import { FsPage, NotFound, fsNodeExists } from './os/fs-page';

export const routes: Routes = [
  // The desktop itself is always rendered by the shell, so this route has nothing to show.
  { path: '', pathMatch: 'full', children: [], title: 'Jay Randolph' },
  // The pages the Chaos Park store listings link to.
  {
    path: 'chaos-park/privacy',
    loadComponent: () => import('./apps/chaos-park/info-pages').then((m) => m.ChaosParkPrivacy),
  },
  {
    path: 'chaos-park/support',
    loadComponent: () => import('./apps/chaos-park/info-pages').then((m) => m.ChaosParkSupport),
  },
  // The same for Crash Crossing, which is only in the apps.
  {
    path: 'crash-crossing/privacy',
    loadComponent: () => import('./apps/crash-crossing/info-pages').then((m) => m.CrashCrossingPrivacy),
  },
  {
    path: 'crash-crossing/support',
    loadComponent: () => import('./apps/crash-crossing/info-pages').then((m) => m.CrashCrossingSupport),
  },
  // Its addresses from before it was renamed (it was Crazy Crossing).
  { path: 'crazy-crossing/privacy', redirectTo: 'crash-crossing/privacy' },
  { path: 'crazy-crossing/support', redirectTo: 'crash-crossing/support' },
  // And for Many Mini Moon Buggies, also only in the apps.
  {
    path: 'many-mini-moon-buggies/privacy',
    loadComponent: () => import('./apps/many-mini-moon-buggies/info-pages').then((m) => m.ManyMiniMoonBuggiesPrivacy),
  },
  {
    path: 'many-mini-moon-buggies/support',
    loadComponent: () => import('./apps/many-mini-moon-buggies/info-pages').then((m) => m.ManyMiniMoonBuggiesSupport),
  },
  // And for Lost Screens' apps (the game itself plays at lostscreens.com).
  {
    path: 'lost-screens/privacy',
    loadComponent: () => import('./apps/lost-screens/info-pages').then((m) => m.LostScreensPrivacy),
  },
  {
    path: 'lost-screens/support',
    loadComponent: () => import('./apps/lost-screens/info-pages').then((m) => m.LostScreensSupport),
  },
  // Store links for promotions: a phone goes straight to its store, anything else to the game's Mobile Games folder.
  { path: 'get/:game', loadComponent: () => import('./os/get-link').then((m) => m.GetLink), title: 'Jay Randolph' },
  // And who to contact about marketing.
  {
    path: 'marketing',
    loadComponent: () => import('./apps/chaos-park/info-pages').then((m) => m.Marketing),
  },
  ...APPS.map((app) => ({
    path: app.id,
    loadComponent: app.load,
    title: `${app.name} - Jay Randolph`,
  })),
  // The Web Apps folder's address from when it was called Applications.
  { path: 'applications', pathMatch: 'full', redirectTo: 'web-apps' },
  { path: '**', component: FsPage, canMatch: [fsNodeExists] },
  { path: '**', component: NotFound },
];
