import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getLinkTarget } from './mobile-games';

/**
 * /get/<game>: phones go straight to the App Store or Google Play, anything else to the game's Mobile Games folder.
 * A script in index.html already sends phones on before the app starts; this covers a cached index.html.
 */
@Component({
  selector: 'app-get-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class GetLink {
  constructor() {
    const slug = inject(ActivatedRoute).snapshot.paramMap.get('game') ?? '';
    const router = inject(Router);
    const window = inject(DOCUMENT).defaultView;
    const target = getLinkTarget(slug, window?.navigator.userAgent ?? '', window?.navigator.maxTouchPoints ?? 0);
    if (target?.store) window?.location.replace(target.store);
    else void router.navigateByUrl(target?.folder ?? 'mobile-games', { replaceUrl: true });
  }
}
