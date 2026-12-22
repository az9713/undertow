# Undertow — build brief

An original 3v3 water polo arena game in flooded ruins, for the browser. One self-contained file: `index.html`.
The tide rises and falls during a match and changes which lanes are dry. That mechanic is the identity of the game; it must change play, not only the look.

## Hard rules
- ORIGINAL work. Do not reuse names, characters, art, text or code from Rimlight or Moonslam (no crews, Gantry Street, Digby, Halley, moon, crab). Use the references below only as a quality bar and for UX patterns.
- One HTML file. Inline CSS and JS. Only external loads allowed: Google Fonts stylesheet (fonts.googleapis.com). No other network. Images only as canvas drawing / inline SVG / data: URIs.
- Plain readable JS, not minified. Put the script last in <body>, wrapped in `{ }`.
- `<title>Undertow</title>`, then `<meta name="claude:search" content="...">` (2-4 sentences, <600 chars: 3v3 water polo arena game in flooded ruins vs computer teams; pick a sea-creature hero, an arena and an upgrade card; tide changes dry lanes; hand-drawn cel style top-down canvas; like a hero brawler / arcade sports game).
- `<meta name="viewport" content="width=device-width, initial-scale=1">`. html/body height:100%, no sideways scroll at 400px; menus must fit at 400px and ~700px wide.
- No alert/confirm/prompt, no downloads, no window.open. Audio only after a user gesture, wrapped in try/catch.
- Wrap localStorage in try/catch (optional use: remember mute + last hero).
- Hot reload state: `window.claude?.hot?.snapshot?.(()=>({hero,arena,muted}))`; boot with `window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {})`.
- Menus: real <button> elements, 44px targets, visible focus, keyboard navigable. Motion off under prefers-reduced-motion for DOM transitions.
- Avoid: purple gradients, emoji icons, neon-on-black, Bricolage Grotesque.

## Reference notes (what makes Rimlight and Moonslam feel finished) — copy the PATTERNS only
Rimlight (played live):
- Title over a live animated scene; "press any key, any button, or click".
- Main menu: huge stacked menu words, short one-line description beside the selected item; "Start here if you are new" tag on the practice mode.
- Hero select: grid of portraits grouped; right panel with role, 10 stat bars with numbers, a NAMED TRAIT with one-sentence effect, signature moves, and a 2-3 line funny bio. Keys shown at the bottom (Esc Back, Enter Pick, "Surprise me").
- Court select: slanted vertical cards; selected one expands with time of day + place line, name, 2-line description, and a one-line RULE MODIFIER in a white tag ("Live rail: ... Turbo refills 30% faster"). Footer shows match rules ("First to 21, by two · 20 second clock · CPU at your level").
- Intro card before play: arena name huge, rule tag, then team versus banner.
- In play: scoreboard top center (team names, scores, target, shot clock), big tilted callout text for events ("OVER YOUR HEADS") with a smaller sub-line naming who did it.
Moonslam (played live):
- Title: logo + Play (Enter) + one-line objective under it ("... Three slams win."), Heroes (shows current pick), How it works, Settings. Loading state draws the scene as line art first, then fills colour.
- "How it works": 3 panels, each one simple pictogram + 2 short lines. Controls row with key caps: WASD Walk, mouse Aim, click Hit, Q Shot, Space Jump, E Super.
- Hero screen: left panel name + 3-word tagline, each ability with key cap (Q / Space / E) + name + one-sentence effect, plus a passive with icon; portrait strip of 9 heroes along the bottom; big hero render.
- Match start: "Pick a card" — 3 upgrade cards, number keys 1/2/3, short funny effect line each ("Lead Boots: Nobody can push you or throw you.").
- HUD: top bar with each team's 3 lives as pips at the ends and a central marker; under it a countdown ("Moon falls in 18") and ONE contextual instruction line that changes with the situation ("They have the crab. Beat it back.", "Hit it into THEIR base."). Bottom-left: HP number bar + 3 round ability icons with key caps and cooldown seconds printed inside. Health bars above every unit in team colour; team-coloured outline on units. "You land here" marker at spawn.
- A day/night cycle in the match: night recolours the whole arena (deep blue field, gold hatched land) — a phase change you can read instantly.
- Art: cel-shaded, thick dark outlines, flat colour with hatched shadows, top-down 3/4 view, lots of props (bushes you hide in, pillars, planters), a crowd in the stands.

## Game design (v1)
- World 1600x900 units, play area x 60..1540, y 60..840, center (800,450). Goals: openings in left/right walls, mouth half-height ~105 around y=450. Team 0 "Breakwater" (cyan #38c8ff) defends LEFT, attacks right. Team 1 "Saltmarsh" (coral #ff6250).
- 3v3: the human controls 1 hero of team 0; 2 bot teammates; 3 bot rivals. Match: first to 5 goals, 3:00 clock; tie at 0:00 → "Next goal wins" sudden death.
- Ball: a buoy ball with height z (gravity). Shots are low (can be intercepted); passes are lobs that fly over players and land at the teammate. Pick up by running over it (z low). Ball bounces off walls and pillars, floats/drifts in water, rolls with friction on stone.
- Tide: levels 0..3 in sequence [0,1,2,3,2,1] repeating, ~13 s per step (arena multiplier). Platforms have a level 1..3; a platform is underwater when tide >= its level; open floor (level 0) is always water. Depth = tide - level + 1 when submerged. Speed: dry 1.0, depth1 0.8, depth2 0.66, depth3+ 0.56 (hero traits modify). Animate the water rising/falling smoothly (~2 s).
- UNDERTOW: while the tide is FALLING, everything standing in water (and a loose ball on water) is pulled toward a drain in the centre (force grows with depth). A player sucked into the drain is stunned briefly, flung out, and drops the ball; a ball that sits in the drain >1.2 s is spat out in a random direction. Show the pull: spiral arcs around the drain, and a top-banner note ("Undertow — the drain is pulling. Get on dry stone.").
- Tide marks: draw 1-3 small notches on each platform so the player can read when it will flood; HUD tide gauge with 4 pips + Rising / Undertow label.
- Controls: WASD/arrows move; mouse aims; left click or J = shoot; right click or K = pass (teammate closest to aim direction); Space = tackle dash (hits carrier → ball pops loose, carrier stunned); Q and E = hero abilities; Esc = pause. Without a mouse, aim = facing.
- Heroes (6, original):
  1. Otto, otter, "Rides the swell". Trait Slick fur: water never slows him. Q Belly slide: long steal slide (take the ball on contact). E Float: 1.5 s cannot be tackled, pushed or pulled.
  2. Bastion, crab, "Holds the line". Trait Hard shell: tackles stun him half as long. Q Claw snap: snatch the ball from a carrier just in front. E Coral wall: short wall of 3 coral posts in front for 4 s.
  3. Lumen, anglerfish, "Calls the ball home". Trait Bright hands: passes 25% faster. Q Lure: pull a loose ball to her from far, or tear it from a close carrier. E Flash: stun rivals near her 0.9 s.
  4. Gully, gull, "Over everything". Trait Long wings: shots 20% faster. Q Swoop: leap to aimed spot (over water, walls, tackles). E Gust: cone pushes rivals and loose ball.
  5. Moray, eel, "Lives in the deep". Trait Deep born: faster in deep water, slower on stone. Q Lunge: steal dash, twice as long when started in water. E Whirl: whirlpool at aimed spot for 3 s dragging rivals and the ball.
  6. Tess, tortoise, "Never in a hurry". Trait Ballast: undertow, gusts and whirlpools cannot move her. Q Shell spin: 0.8 s spin knocks back anyone touched (pops ball). E Anchor: plant 2.5 s, grows wide, blocks shots.
  Each hero: 4 stat bars (Speed, Swim, Throw, Grip 1-5), a short funny bio line. Draw each on canvas with thick dark outline (#14202c), flat colours, one light direction, small team-coloured scarf/band so team is readable on the sprite; team-coloured ring at the feet.
- Upgrade cards (pick 1 of 3 before kickoff, keys 1/2/3): Webbed feet (water slows you half as much), Long arm (shots/passes 20% faster), Barnacle grip (tackles stun you 50% shorter), Tide reader (Q/E recharge 25% faster), Quick fins (tackle recharges 40% faster), Salt legs (10% faster on dry stone).
- Arenas (3), each with a one-line rule tag and its own palette/time of day:
  1. The Sunken Forum — late afternoon, sandstone + teal water. Rule "Drain: when the tide falls, the drain drags everything in the water." (base rules)
  2. Lantern Steps — night, moonlit stone, lamp-post pillars with glow. Rule "Spring tide: the tide turns 30% faster."
  3. Kelp Nave — dusk, green water, kelp beds. Rule "Kelp beds: inside kelp you are hidden from rivals until they come close." (Hidden rivals are not drawn for the human; bots ignore hidden players and use last-seen positions.)
  Layouts symmetric left/right; raised high ground (level 3) in front of each goal, mid-level wings, low lanes, broken pillars as obstacles, open water around the centre drain.
- Bots: roles fwd/mid/back. Carrier: shoot when close or lane clear, pass when pressed and a teammate is ahead and open, otherwise dribble choosing a direction that gains ground, avoids deep water and rivals. Team has ball: get open ahead/opposite side; back stays. Loose ball: nearest chases (predict ball), back guards goal. Rival has ball: nearest (non-back unless carrier near our goal) chases and tackles in range; back guards the line between carrier and goal; the other marks. Steer around pillars. Use abilities with simple triggers. Bots must actually score: tune so a bot-vs-bot match produces goals.
- Flow / screens (DOM overlays above the canvas; a bot-vs-bot attract match runs behind the title and menus):
  Title (logo, objective line, press any key) → Menu (Play, How it works, Sound on/off) → Hero select (6 portraits drawn from the same sprite code, detail panel) → Arena select (3 cards with a small rendered preview, rule tag) → Pick a card (3 random of 6) → intro card (arena name + rule) + 3-2-1 countdown → match → end screen (winner, score, per-player goals and steals; Rematch / New hero / Menu). Esc pauses (Resume / Quit). Pause on window blur.
- HUD (canvas, screen space): top-centre scoreboard with team names, scores, clock (or "Next goal wins"), tide gauge; a banner line under it for tide events; bottom-left ability icons (Space, Q, E) with cooldown sweep + seconds; bottom-centre ONE contextual hint (has ball / teammate has ball / rival has ball / loose ball / undertow warning when you stand in water). Big callouts for goals ("SPLASHDOWN" + "Otto scores"), sudden death, full time. "YOU" marker over the human.
- Juice: splash particles and ripple rings in water, dust on stone, speed lines on dashes, stun stars, screen-shake on goals (small), crowd of little sea-creature blobs in the stands (pre-render the static outer frame + crowd once per arena to an offscreen canvas). WebAudio synth SFX: throw, pickup, tackle, splash, whistle, goal roar, tide horn. Mute toggle.
- Visual quality bar: it should look like an illustrated poster, not a prototype. Warm, specific palettes per arena; platforms with a lit top, a darker side face that shows height, light edge; water with gradient + moving caustic lines; submerged platforms visibly under tinted water with ripples.

## Required check
Expose `window.undertowSelfTest(seconds=400, seed=7)` that runs a headless bot-vs-bot match at fixed dt with a seeded RNG (no DOM, no audio), restores state, and returns `{score, goals, tideLevelsSeen, undertowSeen, ended, seconds}`. It must assert goals > 0, all tide levels 0-3 seen, undertow active at some point, and the match ends. Run it in the browser and report the result.

## Verify by playing
Open the file in Chrome (file:// URL) via the claude-in-chrome tools. Read the console for errors. Go through every screen. Play a match: move, shoot, pass, tackle, use Q and E, see a goal, see a tide change and the undertow, reach the end screen. Hold keys with javascript_tool dispatching keydown/keyup (the computer `key` action only taps). Check the menus at ~400px and ~700px width. Fix what is broken. Take a final screenshot of a match in progress and save it to `shot-play.png` (save_to_disk) — or report its path.
