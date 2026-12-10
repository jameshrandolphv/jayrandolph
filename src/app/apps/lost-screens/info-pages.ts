import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { GAMES_CONTACT, INFO_PAGE_STYLES } from '../../ui/info-page';
import { WindowFrame } from '../../ui/window-frame';

/*
 * The pages the app stores link to: Lost Screens' privacy policy and support page, at /lost-screens/privacy and
 * /lost-screens/support. Lost Screens is unlike the other mobile games (no ads, no leaderboard, no consent form: just
 * one Full Game purchase), so it doesn't use the shared ui/game-info-pages wording; it keeps the same voices: the
 * privacy policy reads as a legal notice and the support page as friendly help. Both must match the shipped apps
 * (jay-games-ios Apps/LostScreens, jay-games-android lostscreens/).
 */

@Component({
  selector: 'app-lost-screens-privacy',
  imports: [WindowFrame, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The window lays itself out in the workspace; neither wrapper element may add a box of its own.
  host: { style: 'display: contents' },
  styles: INFO_PAGE_STYLES,
  template: `
    <app-window-frame title="Lost Screens Privacy Policy" closeLink="/" compact>
      <div class="info-body">
        <h2>Lost Screens Privacy Policy</h2>
        <p class="meta">Effective Date: December 10, 2026</p>

        <p>
          This Privacy Policy (the &ldquo;Policy&rdquo;) describes how Jay Randolph, an independent
          developer (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), handles information in
          connection with the Lost Screens mobile application for iPhone, iPad, and Android devices
          (the &ldquo;App&rdquo;). By downloading, installing, or using the App, you acknowledge that
          you have read and understood this Policy. If you do not agree with this Policy, please do
          not use the App.
        </p>

        <h3>1. Summary</h3>
        <p>
          We do not collect any information through the App. The App contains no advertising, no
          analytics, and no user accounts, does not access the internet to play, and we do not
          operate servers that receive information from it. The only service the App uses is the
          Apple App Store or Google Play, for the optional purchase described in Section 3. This
          summary is provided for convenience only and is qualified in its entirety by the remainder
          of this Policy.
        </p>

        <h3>2. Information Stored on Your Device</h3>
        <p>
          The App stores the following information locally on your device so that it can function:
        </p>
        <ul>
          <li>your settings, such as whether sound is turned on;</li>
          <li>
            a snapshot of the game in progress, taken when you leave the App, so that you can return
            to where you were; and
          </li>
          <li>whether the Full Game purchase described in Section 3 has been made.</li>
        </ul>
        <p>
          This information is not transmitted to us. It remains on your device and is deleted when
          you uninstall the App.
        </p>

        <h3>3. In-App Purchase</h3>
        <p>
          The App may be downloaded and played free of charge. It offers a single, optional,
          one-time purchase (the &ldquo;Full Game&rdquo;), which unlocks every world and character
          in the App, including any added in later updates. All payments are processed exclusively
          by the Apple App Store or Google Play, as applicable, under the terms and privacy policy
          of the relevant platform. We do not receive, process, or store your payment card details
          or billing information. The App is informed only of whether the Full Game has been
          purchased by the account signed in on your device, so that it may unlock the game, and it
          checks this with the platform when it starts and when you choose Restore purchase.
        </p>

        <h3>4. Communications With Us</h3>
        <p>
          If you contact us by email, we will receive your email address and any information you
          elect to include in your message. We use this information solely to respond to your
          inquiry and to provide support, and we retain it only for as long as reasonably necessary
          for those purposes or as required by law.
        </p>

        <h3>5. Your Privacy Rights</h3>
        <p>
          Depending on your place of residence, you may have rights under applicable data protection
          law, which may include the rights to access, correct, delete, or obtain a copy of your
          personal information, and to lodge a complaint with your local data protection authority.
          Because the App does not transmit information to us, we hold no information about you
          from the App. You may nevertheless submit any request to us at the address in the final
          section of this Policy, and we will respond within the period required by applicable law.
        </p>

        <h3>6. Children&rsquo;s Privacy</h3>
        <p>
          The App is not directed to children under the age of 13, and we do not knowingly collect
          personal information from children under 13. The App does not collect personal
          information from any user.
        </p>

        <h3>7. Third-Party Services</h3>
        <p>
          The Full Game purchase is handled by
          <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple</a>
          or
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google</a>,
          each of which operates under its own terms and privacy policy. We are not responsible for
          the privacy practices of third parties, and we encourage you to review their policies.
        </p>

        <h3>8. Changes to This Policy</h3>
        <p>
          We may amend this Policy from time to time. Any amended Policy will be posted on this page
          with a revised Effective Date and will apply from that date. Your continued use of the App
          following the posting of an amended Policy constitutes your acknowledgment of the amended
          Policy.
        </p>

        <h3>9. Contact Us</h3>
        <p>
          Questions, requests, or complaints regarding this Policy may be directed to Jay Randolph
          at <a [href]="'mailto:' + contact">{{ contact }}</a>.
        </p>
        <p><a routerLink="/lost-screens/support">Lost Screens support</a></p>
      </div>
    </app-window-frame>
  `,
})
export class LostScreensPrivacy {
  protected readonly contact = GAMES_CONTACT;

  constructor() {
    inject(Title).setTitle('Lost Screens Privacy Policy - Jay Randolph');
  }
}

@Component({
  selector: 'app-lost-screens-support',
  imports: [WindowFrame, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The window lays itself out in the workspace; neither wrapper element may add a box of its own.
  host: { style: 'display: contents' },
  styles: INFO_PAGE_STYLES,
  template: `
    <app-window-frame title="Lost Screens Support" closeLink="/" compact>
      <div class="info-body">
        <h2>Lost Screens Support</h2>
        <p class="meta">Help for wanderers on iPhone, iPad and Android</p>

        <p>
          Lost Screens is a walk through endless worlds that feel strangely familiar. Each one goes
          on forever, and the only way out is a portal that shows the next world inside it. Something
          tall is always following, a little slower than you can run, so keep moving and step
          through before it reaches you.
        </p>

        <h3>How do I play?</h3>
        <ul>
          <li>Walk with the d-pad. It steers like a stick, so you can slide your thumb around it.</li>
          <li>Hold A to sprint, and hold B to look behind you.</li>
          <li>L and R glance left and right.</li>
          <li>Press Select to sit down and take it all in, and Start to pause.</li>
          <li>Walk into a portal to travel to the world inside it.</li>
        </ul>

        <h3>What&rsquo;s free, and what does the Full Game add?</h3>
        <p>
          The green hills and the red moon desert are free to explore for as long as you like. Every
          third portal shows a world that&rsquo;s still locked; step into it and you can unlock the
          Full Game with one purchase. It opens every world, the other wanderers you meet along the
          way, and every world added in future updates. There are no ads, ever.
        </p>

        <h3>I bought the Full Game but it&rsquo;s still locked</h3>
        <p>
          Walk into a locked portal and tap <em>Restore purchase</em> on the unlock card, or use
          <em>Restore purchase</em> in the About screen. Make sure you&rsquo;re signed in with the
          same Apple ID or Google account you bought it with. Restoring is always free. On iPhone
          and iPad, Family Sharing members get the Full Game too.
        </p>

        <h3>I got a new phone or reinstalled the game</h3>
        <p>
          Download Lost Screens again with the same Apple ID or Google account and the Full Game
          unlocks by itself (or tap <em>Restore purchase</em>). Every walk starts in the hills
          anyway, so there&rsquo;s no progress to lose.
        </p>

        <h3>Can I use a game controller or keyboard?</h3>
        <p>
          Yes. Connect a controller and the on-screen buttons tidy themselves away: the d-pad or left
          stick walks, the shoulder buttons and triggers are L and R, and Start and Select are where
          you&rsquo;d expect. Touch the screen to bring the on-screen pad back. Keyboards work too:
          arrows or WASD to walk, X or K for A, Z, J or Space for B, Enter for Start, Backspace for
          Select, and Q and E for L and R.
        </p>

        <h3>I can&rsquo;t hear anything</h3>
        <p>
          Lost Screens is best with sound: every world has its own wind, crickets, chimes or whale
          song. Tap the speaker button beside the controls to switch sound on. On iPhone and iPad the
          silent switch mutes the game too, so your own music can keep playing.
        </p>

        <h3>What happens when I leave the game?</h3>
        <p>
          It pauses straight away, sound and all, and picks up where you were when you come back.
        </p>

        <h3>Can I play offline?</h3>
        <p>
          Absolutely. The whole game is on your device. Only buying or restoring the Full Game
          needs a connection.
        </p>

        <h3>Can I get a refund?</h3>
        <p>
          Purchases are handled by Apple and Google, so refunds are too. On iPhone and iPad, head to
          <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener"
            >reportaproblem.apple.com</a
          >. On Android, open your
          <a href="https://play.google.com/store/account/orderhistory" target="_blank" rel="noopener"
            >Google Play order history</a
          >
          and pick the purchase.
        </p>

        <h3>Something else?</h3>
        <p>
          Email <a [href]="'mailto:' + contact">{{ contact }}</a> and tell us which phone or tablet
          you have and what happened. A real person reads every message, and you&rsquo;ll hear back
          within a few days. The full details of what the game keeps (almost nothing) are in the
          <a routerLink="/lost-screens/privacy">privacy policy</a>.
        </p>
      </div>
    </app-window-frame>
  `,
})
export class LostScreensSupport {
  protected readonly contact = GAMES_CONTACT;

  constructor() {
    inject(Title).setTitle('Lost Screens Support - Jay Randolph');
  }
}
