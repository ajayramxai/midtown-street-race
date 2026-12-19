# Midtown Street Race

A GTA-style night-city racer that runs in the browser — built by talking to AI.

**▶ Play it:** https://ajayramxai.github.io/midtown-street-race/

Race a wedge supercar, a fastback muscle car or a sport bike through Manhattan-style avenues against three AI rivals. Get out and walk, take parked cars or carjack a cab, and explore the whole city — the road is only a suggestion.

## Features

- A big city with districts: Midtown core, Financial District towers, Old Brick brownstones, Docklands warehouses and containers, East Village and Midtown Park with a pond, linked by curving GTA-style avenues (Midtown Ring, Neon Highway, Financial Avenue and more) with their own traffic
- Landmarks with life: Ferris wheel carnival, construction crane, fountain plaza, basketball court, food trucks, joggers and a news helicopter
- 3D city with a live sky: golden sunset → neon night → rainstorm with lightning, wet reflective roads and working traffic lights
- **Creator City** free roam: earn views and followers from stunt jumps, drift zones and near misses, and climb from Rookie to Legend
- In-game phone with missions: Rush Delivery, Taxi Fare, Stunt Reel and Drift King
- Game-style home screen: player card with creator rank, Free Roam, Race, Garage, Leaderboard, Settings and How to play
- Garage: 8 cars and 3 bikes with studio photos rendered in-game, buy rides with in-game cash, unlock rides with followers, paint jobs, engine / nitro / tyre upgrades and repairs, saved on your device
- Shops at the park gate: taco and burger trucks (food heals you, Volt energy makes you run faster, film a food review for views) and the Drip Co. clothing store (hats, tops, pants, shoes, sunglasses, chains), with sellers who greet you
- Deer, dogs and cats in the park and cats on the streets: they meow, bark or call when you get close, look at you, and run off if you hit them (they never get hurt)
- Fairer 4–5 star chases: police can't land hits back to back, moving targets are harder to hit, and army shells hurt less
- Car damage: dents, smoke, smashed headlights; skid marks and tyre smoke
- Supercar, fastback, GT coupe (unlockable), and three motorbikes: a classic Bullet-style bike, a sport bike and a race bike (unlockable), plus city traffic: taxis, buses, SUVs, vans, pickups and hatchbacks
- 3-lap race against three named rivals (rivals only appear in races), nitro boost
- 5-star wanted level: cruisers → officers who shoot → SWAT trucks → a police helicopter with a spotlight and marksman → an army tank; escape for a cash bonus
- NEWS 7 helicopter films your big chases live for extra views
- Weapon shop: pistol, SMG, shotgun, assault rifle, sniper rifle, minigun, grenade launcher and rocket launcher; shot-up cars smoke, catch fire and blow up
- An elevated train line circling the city
- A river with a dock and drivable speedboats moored along the riverside; swim to the wall to climb out
- Full city map with district and avenue names; tap anywhere or pick a place and the GPS routes you along the roads
- On foot: walk, punch, pistol, get in any parked or moving car, bus, cop car or army tank (tanks shrug off bullets and fire their cannon); people react out loud
- Your name on your number plate and next to your health bar
- Online leaderboard: top 10 for followers, money and fastest 3-lap race (scores kept by a small Netlify function on the `scoreboard` branch)
- Cheat codes (press ` or / on a keyboard, or tap 🎮): GODMODE (unlimited health), TANKMODE, BIGBUS, SUPERCAR, FULLHEAL, NOSTARS, FIVESTARS, ALLGUNS, CASHFLOW
- Animated game HUD, mini-map, three camera views, drag to look around
- Engine, crash and city sounds plus a synthwave soundtrack, all generated in the browser
- Plays on phones (portrait or landscape) and desktop

## Controls

| Action | Keyboard | Phone |
|---|---|---|
| Drive / walk | WASD or arrow keys | ◀ ▶ GAS BRAKE |
| Handbrake / punch | Space | HAND / PUNCH |
| Get in / out | F | GET IN / GET OUT |
| Camera | C, drag the mouse, wheel to zoom | VIEW, drag on screen |
| Pause | P or Esc | ❚❚ |
| Music | M | ♪ button |

On iPhone, turn the silent switch off to hear sound. For full screen, use Safari's Share → **Add to Home Screen** and open it from there.

## Built with

- [Three.js](https://threejs.org) (MIT) for 3D rendering
- [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT) for the animated people
- Animal sounds: CC0 recordings from OpenGameArt.org (see `sounds/CREDITS.md`)
- Web Audio API for every sound and the music
- One HTML file

Built by [Ajay Ram](https://github.com/ajayramxai) with AI assistance (Claude). Billboards and screens feature work by [AchieverCoach Media](https://achievercoachmedia.com).

The video clips in `videos/` are AchieverCoach Media portfolio work and are not covered by any open-source licence.

The people in `people/` come from Microsoft Rocketbox (© 2020 Microsoft, MIT License, see `people/LICENSE-Rocketbox.md`), converted for the web.

## Source code and licence

The source code is private. This repository holds the compiled game that runs at the link above.

© 2026 Ajay Ram / AchieverCoach Media. **All rights reserved.** Please don't copy, modify or republish the game, in whole or in part. See [LICENSE](LICENSE).
