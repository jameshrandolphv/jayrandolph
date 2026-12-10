# Changelog

## 1.10.17
- Lost Screens has a privacy policy and a support page, for its App Store and Google Play listings: jayrandolph.com/lost-screens/privacy and /lost-screens/support, also listed in Documents

## 1.10.16
- Store links for promotions: jayrandolph.com/get/chaos-park, /get/crash-crossing and /get/moon-buggies open the game in the App Store on an iPhone or iPad and in Google Play on Android, straight away, before the rest of the site loads
- On a computer (or any other device) the same links open the game's folder in Mobile Games, with both store rows
- /get/many-mini-moon-buggies works too
- The Mobile Games test expects Many Mini Moon Buggies' Google Play row (it still expected the greyed-out row from before 1.10.15)

## 1.10.15
- Mobile Games links Many Mini Moon Buggies on Google Play, so all three games now have both store rows

## 1.10.14
- A Gameboy Games folder on the desktop, with LOST SCREENS.gba: it opens lostscreens.com, where the Game Boy Advance game plays in the browser

## 1.10.13
- Planet F's version folders come straight from its GitHub releases: a new release shows up in Desktop Apps > Planet F by itself, newest first, with its .exe as the Windows download and its .zip (or .dmg) as the Mac one
- If GitHub can't be reached, the folder still lists the versions the site was built with

## 1.10.12
- Planet F's downloads work: they pointed at file names the GitHub release doesn't use (it serves Planet.F.exe and Planet.F.zip)
- Planet F's download rows show the game's icon, with a small Windows or Apple logo after each file name

## 1.10.11
- Applications is renamed Web Apps (the old /applications address still opens it)
- A Desktop Apps folder on the desktop, with a Planet F folder holding a folder per version; alpha-1.0.0 lists Planet F.exe (Windows) and Planet F.app (Mac) as downloads, served from the planet-f-release repo's GitHub release

## 1.10.10
- Mobile Games links Many Mini Moon Buggies on the App Store; its Android row stays greyed out until the Google Play listing is live

## 1.10.9
- Mobile Games links Chaos Park on Google Play and Crash Crossing on the App Store and Google Play; only Many Mini Moon Buggies is still greyed out
- The games' privacy policies are rewritten as formal notices, with numbered sections, and now also cover emails sent to support, privacy rights by region, how US state laws treat ad personalization, data retention and third-party services; none of what the apps do has changed
- The games' support pages have a friendlier voice and new answers: turning the sound on, playing offline and refunds
- Crash Crossing's privacy policy and support page cover the Android app as well as iPhone and iPad
- The three games share one privacy policy and one support page layout, so a change is made to all of them at once
- The first visit downloads a little less code (about 30 kB): Film Sim's image decoders and film engine load when a photo is first opened in it, not with the desktop
- The wallpaper starts loading straight away instead of waiting for the stylesheet
- Film Sim: opening a second photo while a large one is still decoding no longer ends with the first one on screen
- Film Sim: if the film engine or a film's data fails to download (a dropped connection, say), the next change tries again instead of failing until the page is reloaded
- Chaos Park and Flights load their fonts once per visit, however many times they are opened
- The site has a description for search results and link previews
- About.txt says Chaos Park is on the App Store

## 1.10.8
- A Mobile Games folder on the desktop, with a folder for each game (Chaos Park, Crash Crossing, Many Mini Moon Buggies) listing its iOS and Android store pages beside the app icon
- Chaos Park (iOS) opens the App Store in a new tab; the other rows are greyed out until those listings are live

## 1.10.7
- Many Mini Moon Buggies has a privacy policy and a support page, for its App Store and Google Play listings
- Both are in Documents too

## 1.10.6
- The Applications folder is a plain folder icon, without the A on its front

## 1.10.5
- The Crash Crossing support page matches the game's new touch controls: hold someone on foot to hail a taxi, and double-tap someone with a line to send them through a red light

## 1.10.4
- Crazy Crossing is now Crash Crossing (the name was taken on the App Store): its privacy policy and support pages moved to `/crash-crossing/privacy` and `/crash-crossing/support`, the old addresses lead there, and Documents lists them under the new name
- The Crash Crossing pages cover the game's shop: the money earned and what's bought with it stay on the device, and the shop never takes real money

## 1.10.3
- The desktop has an Applications folder holding every app and game; the apps keep their own addresses
- Flights! is off the dock, which now holds the desktop, Chaos Park and Write Stuff
- Documents lists its files as tall rows: About.txt first, then the Chaos Park and Crazy Crossing privacy policies and support pages and Marketing.txt (which open those pages), and DO NOT OPEN.txt last. The changelog no longer shows there
- About.txt says who I am
- The privacy, support and marketing windows now open centred and maximise to the full screen

## 1.10.2
- Privacy policy and support pages for the Crazy Crossing app at `/crazy-crossing/privacy` and `/crazy-crossing/support`

## 1.10.1
- A marketing contact page at `/marketing`
- Chaos Park (rules for the apps' Dusty Canyon): the arch is now an old train bridge; from 15 laps a coyote now and then runs across it and drops TNT in one lane, which flashes for 4 seconds and blows away anyone close by in that lane, costing a life
- Chaos Park (rules for the apps' Jungle Jam): the river winds in from the middle of the screen in a broad curve through the far half and back; the first bridge it reaches is of long planks, one a lane, with one missing, and anyone one lane wide who walks onto the gap falls in, floats down the river and scores a point at the end (anyone wider steps across); from level 50 a second plank goes. The jungle's gorillas are a little slower
- Chaos Park: streaks say "STREAK", then "2X STREAK", "3X STREAK" and so on (the scoring is the same)
- Chaos Park (rules shared with the iOS and Android apps, whose courses have predators): a predator stops changing lanes once it's about to catch someone, so moving them out of its lane in time gets them away
- Chaos Park (rules shared with the apps' Dusty Canyon): a tumbleweed stuns whoever it rolls into but no longer costs a life
- Chaos Park: visitors waiting to come in stand far enough back that they don't poke into the road
- Chaos Park: the carriage's horse trots, its legs, head and tail moving as it goes
- Chaos Park: now and then a visitor on foot remarks on the day ("Nice day out")
- Chaos Park: run groups pick up tokens too, all but a duplicate
- Chaos Park (rules for the apps' courses, which the web sim holds): Jungle Jam gets a three-lane river across its far half under two bridges, with swimmers, canoes, fishing boats and alligators that each score a point when they get across; alligators hunt swimmers and sometimes climb out onto the trail. The Haunted Mansion gets a two-lane hall through the house and a graveyard road with their own traffic

## 1.10.0
- Chaos Park 1.1: the difficulty climbs much more slowly after 10 laps (at 0.4 of the rate, so laps 10 to 35 play like 10 to 20 used to), and a visitor more can come in every 5 levels instead of 4. From 150 laps one more can come in every 10 laps, up to 26
- Chaos Park: patches arrive at 50 and 100 laps (were 25, 50 and 100), the second carriage at 110 laps (was 10), and run groups from 12 laps, every 20 to 50 seconds until 50 laps
- Chaos Park: carriages now take tokens, except a duplicate or extra laps, and what they take lasts them two laps
- Chaos Park: a new autopilot token (a steering wheel). Whoever takes it glows blue and changes lane, or slows down behind someone slower, to stay out of collisions for the rest of their laps
- Chaos Park: streaks. Every 10 laps in a row without losing a life makes each lap worth a point more (x2, x3...); losing a life starts it again
- Chaos Park: dusk falls from lap 120, and cars switch on their headlights and carriages their lanterns
- Chaos Park: bikers turn up more often (about one visitor in four, was one in six), so the first ones come sooner
- Chaos Park: the streak shows as "10 STREAK" in the middle of the screen for a moment, then a gold glow round the edges of the screen while it lasts
- Chaos Park: bikers and cars are a little slower (about 6%)
- Chaos Park: now and then a slow visitor comes round with a walking frame or in a wheelchair, and some cars are police cars
- Chaos Park: back on the title, the park keeps the season of the one just played, and a crowd of visitors on autopilot goes round behind the title and how-to-play cards
- Chaos Park: the how-to-play rules sit centred between the title and GOT IT!, with shorter wording
- Chaos Park: a sound button at the bottom left of the title switches sound on and off (the same switch as the menu bar's)

## 1.9.3
- Chaos Park: six new tokens, ten in all, and a token's effect now lasts for the rest of the visitor's laps instead of a few seconds. A rare rainbow star flashes its taker through the rainbow and knocks anyone it touches off the track with no life lost, scoring the laps they had left (a carriage scores nothing, and another comes along later). Fire gives super speed (1.5x) and a turtle halves it; strength adds two laps; a coin adds a point; a skull is a wreck that costs a life (unless they have a star); and a spiral slows the whole game to half speed for 10 seconds before easing back. Carriages and run groups still can't take tokens
- Chaos Park: run groups come 10 to 45 seconds after you reach 10 laps, and again 10 to 45 seconds after the last one has gone, instead of every 45 to 65 seconds
- Chaos Park: the ball fields' lines are fainter
- Chaos Park: a heart you gain grows in instead of popping big, so every heart by the lap counter is the same size
- Chaos Park: the how-to-play card is a little taller with more room round and between its rules, drops the tokens row, and sums up lives with one heart: "Too many collisions and the game is over!"

## 1.9.2
- Chaos Park: the hearts by the lap counter show only the lives you have left; a lost one simply goes instead of turning into an empty outline
- Chaos Park: the pause button sits a little further in from the corner, clear of the park's rounded edge

## 1.9.1
- Chaos Park: lap numbers sit in the middle of their circles (they were a little low and to the right)
- Chaos Park: tokens stay on the road for 18 seconds instead of 12, and a heart on the road is drawn as a plain heart like the ones by the lap counter
- Chaos Park: empty hearts keep the same outline as full ones, so a heart no longer looks smaller once it is lost
- Chaos Park: the pause button is gray, and the trophy on the title card is level with "Your best"

## 1.9.0
- Chaos Park: a run now has lives instead of a collision count. You start with three, and hearts that turn up on the road now and then give one back when a visitor runs over them, up to five
- Chaos Park: two more tokens on the road. A duplicate adds a copy of the visitor right behind it (it can't cause a collision as it appears), and invisibility makes the visitor see-through for a few seconds so it passes through everyone else
- Chaos Park: tokens start appearing once you have 5 laps, one at a time, and fade away if nobody takes them. The how-to-play card explains them

## 1.8.4
- Chaos Park: the privacy policy and support page match the apps, which no longer show a banner, and say that the "Keep going" video is still offered after Remove Ads

## 1.8.3
- Chaos Park: "Your best" and its trophy are centred together on the title card
- Chaos Park: the how-to-play rules fit inside their notice board, with room under the last line for the button
- Chaos Park: the ball fields look like real ones, with a bigger clay infield arcing round the pitcher's mound, grass inside the base paths, clay round each base and home, and foul lines out to the edge of the grass
- Chaos Park: privacy policy and support pages for the app stores, at `/chaos-park/privacy` and `/chaos-park/support`, and an `app-ads.txt` for AdMob

## 1.8.2
- Bat Out! is switched off for now: it is gone from the desktop and the dock, and `/bat-out` no longer opens it. Its code is kept so it can come back

## 1.8.1
- Bat Out!: much easier to hit. A swipe now meets the ball where you see it; before, it was checked against where the pitch would end up, so swiping through the ball a moment early went over it. Your bat is also wider and more forgiving of timing than the computer's
- Bat Out!: a gold ring on the plate shows roughly where each pitch is heading, and a soft band round your swipe shows how wide your bat is
- Bat Out!: full screen now fills the whole screen instead of leaving a gap on the right
- The dock shows the desktop and the three newest apps, so it fits on a phone; the rest are on the desktop

## 1.8.0
- Added Bat Out!, an arcade baseball game drawn in Chaos Park's cartoon style, seen through the batter's or the pitcher's eyes: swipe through the pitch to hit it, or swipe up from the pitcher to throw (a straight flick for a fastball, a hook for a slider or curveball, a flick back down for a sinker, a pause for a knuckleball)
- Five ways to play from the menu: one turn at bat, one turn on the mound, or a 3, 6 or 9 inning game against the computer with a line score at every change of sides, walk-offs and extra innings
- Every ball in play is fielded by the defence by the rules: fly outs, line outs, ground outs, double plays, sac flies, runners tagging up and taking extra bases, singles to home runs and grand slams

## 1.7.6
- Chaos Park: no more hedge round the screen, and the park now takes the exact shape of the screen however long or square it is (it used to stop at twice as long as wide, leaving city showing beside it on phones held sideways)
- Chaos Park: on long, narrow screens the road reaches both ends, as a rounded rectangle, instead of shrinking to a small oval in the middle

## 1.7.5
- Chaos Park gets a park look of its own instead of Flights!' borrowed menus: wooden noticeboard cards, green and wood sign buttons, a round green pause button, a hedge round the screen, and a yellow "!" bubble with a bike-bell ding for anyone about to collide
- Chaos Park wording: "Pile-up!" on game over, "New park record!" with a trophy for a new best, "BEST" and "YOUR BEST" for the high score, and "Taking a breather" when paused

## 1.7.4
- Chaos Park plays at 70% of its old speed, cars are only a little faster than bikes, only one car is in the park at a time, and run groups come as soon as the score reaches 10, then every 45 to 65 seconds

## 1.7.3
- Chaos Park builds a park about 10 times faster and World's Longest Game builds a level about 45% faster, with exactly the same parks and levels as before, so the game generator tests no longer time out
- Tests: the road-fits-the-frame park check makes one assertion per park instead of one per point of road, and the three World's Longest Game tests that build 18 to 30 whole levels get the same 60s limit as the other heavy generator tests

## 1.7.2
- Flights!: a simpler game-over card with just the headline, your landing count and the buttons

## 1.7.1
- Flights!: a simpler title card with just the name in script, a reworded how-to-play and a cleaner app icon

## 1.7.0
- Chaos Park: the park fills the screen, with wider lanes and bigger sprites on small devices; runs end on the third collision (the first two stun whoever was hit); slippery patches appear at 25, 50 and 100 points

## 1.6.3
- World's Longest Game keeps every room in rhythm: all of a room's enemies move to one beat and fall back into step within a few loops (two in the first levels), instead of drifting slowly out of sync
- Gentler first levels: slower enemies, new patterns and layouts introduced more gradually, a free square to stand in between pairs of lanes, and fewer odd extra enemies filling gaps; no room can ever be walked through without meeting an enemy

## 1.6.2
- Chaos Park: one slippery patch per park instead of two; bikers shout "Out of my way!" when closing in on someone on foot
- World's Longest Game eases in more gently: fewer enemies and roomier lanes in the first levels, no stationary dots before level 10, and stationary dots never placed right beside the start, checkpoints or finish

## 1.6.1
- Chaos Park: two small slippery patches in every season (ice, puddles, mud or leaf piles), rare run groups of 6 to 12 runners, rats that bite and daze people, and a rewritten how-to-play card

## 1.6.0
- Added Chaos Park, a lane-swiping traffic game on a randomly generated park loop, with a random season every play (and ice in winter); swipe a mover forward to speed it up and back to slow it down

## 1.5.2
- Flights! fills its window and can be maximized, with a flash where a flight path snaps onto its runway, centred score counters and a redrawn stewardess

## 1.5.1
- File menu in the menu bar while a photo is open; the menu bar shows Finder instead of long folder names
- Fixed setting a photo you had already viewed as the wallpaper (or opening it in Film Sim) failing in Safari
- Fixed a stutter when tapping in Flappy Cat; taller, higher arrow keys in World's Longest Game

## 1.5.0
- Added Flights!, an air traffic control game with a new airfield every play

## 1.4.2
- Can now set wallpaper from photos; World's Longest Game bug fixes

## 1.4.1
- Bug fixes

## 1.4.0
- Photos are now served from an S3 bucket; added all scanned film photos

## 1.3.3
- Increased difficulty and variety of levels generated in WLG

## 1.3.2
- Fixed a frame delay on high refresh screens for Flappy Cat; swapped to a d-pad in World's Longest Game

## 1.3.1
- World's Longest Game difficulty and gameplay adjustments

## 1.3.0
- Added World's Longest Game; Flappy Cat bug fixes

## 1.2.1
- Fixed some issues with Flappy Cat

## 1.2.0
- Added Flappy Cat and Text Edit

## 1.1.0
- Added Film Sim app and Finder

## 1.0.0
- Initial site layout
