# 🐾 PawHouse · Pixel

A calm, pixel-art place to study: a cosy room with five cats and dogs, **13 painterly nature scenes**,
and a music player with classical piano, US/UK lofi, oldies and Russian music.
Pure HTML/CSS/JS — no build step, no images, no audio files. Everything is drawn and synthesized in code.

## 🗺️ Scenes (🗺️ Scenes button)
Rendered at low resolution with soft posterization and light dithering, then upscaled without smoothing.
Each scene uses aerial perspective, rim light, mist, light rays, water reflections and colour grading,
and has a small story element and a short caption. All motion is slowed down for a quiet, unhurried feel.

| Scene | What happens | Nature sounds (random) |
|---|---|---|
| 🏠 Pet House | Five cats and dogs, day/night by real time | pet sounds |
| 🏖️ Golden Hour Beach | Slow waves, sun path on the sea, a sailboat, lighthouse | waves, gulls, wind |
| ⛰️ Cliffside at Dusk | Someone sits at the edge as the sun sets | wind, distant waves, gulls |
| 🌲 Morning Forest | Light rays, drifting mist, a grazing deer | birds, woodpecker, leaves, stream |
| 🌌 Under the Milky Way | Galaxy, shooting stars, tent and campfire | crickets, owl, crackling fire |
| 🌠 Northern Lights | Aurora over a frozen lake, a lit cabin | wind, wolf, cracking ice, owl |
| 🌾 Wheat Fields at Sunset | Windmill, lone oak, a train passing far away | wind, cicadas, birds |
| 🌷 Spring Meadow | Bench under a blossom tree, wildflowers | bees, birds, wind |
| 🌸 Sakura Stream | Wooden bridge, stone lantern, falling petals | stream, birds, wind chimes |
| 🌧️ Rainy Lake | Rain, ripples, lantern on the dock, distant lightning | rain, frogs, drips, thunder |
| ❄️ Snowy Cabin | Moonlight, warm windows, a fox passing by | wind, fire, owl |
| 🏞️ Mountain Lake at Dawn | Mirror lake, mist, a canoe, jumping fish | loon, splash, birds, frogs |
| 🏜️ Desert Moonrise | Huge moon, dunes, a camel caravan | wind, coyote, crickets |
| 💧 Waterfall at Twilight | Falling water, rising spray, fireflies | water, crickets, frogs |

Nature sounds are synthesized with Web Audio and play **sparsely and randomly** at low volume,
with their own 🌿 toggle and volume slider so they never drown out the music.

## 🦊 Wildlife
Every so often an animal that belongs to the scene wanders in and lives a small moment of its own, then leaves.
One story at a time with long quiet gaps in between; a shuffled bag per scene means the same story never plays twice in a row,
and each story also varies its direction, position and timing.

| Scene | Visitors |
|---|---|
| 🏖️ Beach | crab digs into the sand · gull lands and pecks · sea turtle crawls to the surf · dolphins arc offshore · sandpipers chase the waves |
| ⛰️ Cliffside | mountain goat stands by the watcher · rabbit keeps them company · eagle circles · a whale spouts and dives |
| 🌲 Forest | squirrel climbs a tree to eat · fox pounces on a mouse · hedgehog curls into a ball · two rabbits (one on watch) · robin sings on the log |
| 🌌 Milky Way | fox sleeps by the fire · owl perches on the lone tree · bats · hedgehog by the tent · deer on the ridge |
| 🌠 Northern Lights | arctic fox watches the sky then dives into snow · reindeer herd · wolf howls · snowy owl · white hare |
| 🌾 Wheat Fields | rabbit pops out of the wheat · deer bounds across · hawk hovers and dives · fox naps in the sun |
| 🌷 Spring Meadow | bluebird sings on the bench · hedgehog sniffs flowers · doe and fawn graze · rabbit and baby |
| 🌸 Sakura Stream | heron fishes · cat grooms on the bridge · sparrows scatter · koi leap |
| 🌧️ Rainy Lake | frog croaks on a lily pad · duck family · heron shakes off the rain · otter floats and dives |
| ❄️ Snowy Cabin | white hare · deer drawn to the window light · cardinal puffs up on the fence · fox dives for mice · snowy owl |
| 🏞️ Mountain Lake | loon calls and dives · deer drinks at the dock · mallard pair · beaver tows a branch · heron skims the water |
| 🏜️ Desert | fennec fox digs · roadrunner sprints · jackrabbit leaps · coyote calls to the moon · owl on the cactus |
| 💧 Waterfall | heron fishes · raccoon washes its paws · otter plays · bats leave at dusk · deer drinks |

## 🐾 Pet life (v6)

| Behaviour | What happens |
|---|---|
| Friendships | Every pair of pets has a hidden friendship score (saved). Friends play and cuddle more; a cat and a dog who don't get along may hiss 😾 |
| Tag & play-fights | Two pets chase each other, wrestle, swap roles for a few rounds, then celebrate |
| Greetings | Pets walk up to each other and sniff noses |
| Stalking | Cats sneak up on a dog's tail, or on your mouse cursor when it stays still on the floor, then pounce |
| Perches | Cats jump onto the windowsill and the cat tower; cats and dogs nap on the sofa |
| Routines | Stretch after waking up, sunbathe in the moving sun patch, gather near the lamp in the evening, cuddle a friend at night |
| Music | When music plays, pets sometimes vibe to it 🎵 |
| Little habits | Dogs sniff the plant, cats sharpen their claws on the post |

## 🌦️ Room environment (v6)

- **Weather** outside the window: rain (with distant thunder — the dogs hide in bed), snow in winter, clear skies
- **Sun patch** on the floor that follows the real time of day, with floating dust
- **Visitors**: a bird lands on the windowsill (cats come to watch and chatter), a butterfly or a night moth flutters in (cats hunt it), a robot vacuum roams the floor (dogs bark, a cat may ride it 😎)
- **Fairy lights** in December

## 🧰 Utilities (🧰 More button, or press U)

Performance mode · focus length 15/25/50 min with an automatic 5-minute break · music sleep timer · to-do list · today's stats · best friends · wildlife journal (every wildlife moment you have seen) · screenshot · fullscreen · install as an app.

Keyboard: `Space` play/pause · `←/→` tracks · `F` focus · `S` scenes · `M` music · `U` utilities · `P` screenshot · `H` hide UI · `?` help.
Lock-screen/media-key controls (Media Session) and screen wake lock during focus are supported.

## ⚡ Performance (v6)

- Frame cap: **Auto** 30 fps (lowers itself to 20 fps and bigger pixels on slow devices), **High** 60 fps, **Eco** 20 fps with bigger pixels; focus mode caps at 24 fps
- The room is drawn at about 2× the pixel grid instead of full screen resolution, then pixelated (much less fill work)
- Rendering pauses when the tab is hidden
- **Offline / installable (PWA)**: `manifest.json` + `sw.js`. `version.txt` is never cached so updates still arrive immediately

## 🎵 Music library (🎼 button)
| Tab | Content | Source (free, no API key) |
|---|---|---|
| 🎹 Piano | 8 offline classical pieces + online piano | Web Audio · Audius |
| 🌙 Lofi | 10 offline US/UK-style lofi tracks + lofi hip hop / chillhop + 24/7 lofi radio | Audius · Radio Browser |
| 📻 Oldies | Old 78rpm records (US/UK) + US/UK oldies radio | Internet Archive · Radio Browser |
| 🇷🇺 Russian | Russian lofi, Russian retro/lofi radio, Russian records | Audius · Radio Browser · Internet Archive |
| 🔎 Search | Offline music + Audius | |

Radio stations are live streams (LIVE, no seeking). On HTTPS hosting only HTTPS streams are listed.
Offline piano and lofi keep working without a connection. Titles from online sources appear in their original language.

## Structure
```
manifest.json     PWA manifest
sw.js             offline cache (service worker)
icons/            app icons
index.html          UI + controls + version/cache bootstrap
version.txt         latest published version number (read by every visitor, never cached)
assets/style.css    pixel UI
assets/pixel.js     pixel renderer (low resolution, palette / posterize, dithering)
assets/room.js      room, pet AI, toys, lighting
assets/scenes.js    13 painterly nature scenes
assets/wildlife.js  scene wildlife: pixel sprites, behaviour scripts, scheduler
assets/ambient.js   random nature sounds (Web Audio)
assets/music.js     piano + synthesized lofi + Audius + Radio Browser + Internet Archive + player
```

## Deploy
Push the whole folder to a GitHub repository and enable **GitHub Pages** (branch `main`, folder `/root`). No build needed.
Make sure `assets/vpop.js` from older versions is deleted from the repository.

## Publishing an update
1. Change the files you need.
2. Bump the version in **two places** to the same number:
   - `index.html` -> `var V = '6';`
   - `version.txt` -> `6`
3. Commit and wait 1-2 minutes for GitHub Pages.

Every visitor's page checks `version.txt` (bypassing the cache). If it is newer than the page they have,
the page reloads itself once at `?v=<new>` and downloads fresh CSS/JS (`?v=<new>` on every asset).
When a device sees a new version for the first time, saved data (pet stats, current track, scene, volumes) is reset to defaults.

## Changelog
| Version | Changes |
|---|---|
| v6 | Pet friendships, play-fights, perches, routines, music vibing, cursor stalking; weather, sun patch, bird/butterfly/moth/robot-vacuum visitors, fairy lights; utilities panel (quality, timers, to-do, stats, journal, screenshot); PWA, Media Session, wake lock; frame cap + adaptive quality + lighter room rendering. Journal, stats, to-dos, friendships and quality now survive updates |
| v5 | Final package: automatic update check (`version.txt`), versioned assets, old saved data cleared on update, `vpop.js` removed |
| v4 | Wildlife: 59 small animal stories across 13 scenes |
| v3 | Painterly scenes, slower motion, scene captions, English-only UI |
| v2 | 13 nature scenes, random nature sounds, US/UK lofi, oldies, Russian music |
| v1 | Pixel-art conversion of the pet room |

