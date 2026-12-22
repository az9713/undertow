# Undertow

**Play it now: https://az9713.github.io/undertow/**

Undertow is a 3v3 water polo arena game set in flooded ruins. You play one sea-creature hero with two bot teammates against three bot rivals. During the match the tide rises and falls. It floods the stone lanes, and when it falls an undertow drags everything in the water toward a drain in the middle.

![A match in progress: high tide, the undertow pulling players toward the centre drain](shot-play.jpg)

The whole game is one file, `index.html` (about 121 KB). It has no build step and no dependencies, and it needs no server. It loads Google Fonts and falls back to system fonts when they are not available.

**How it was made:** [Development journey](https://az9713.github.io/undertow/DEV-JOURNEY.html). The page covers every step: the request, the reference games, the security block, the agent that wrote the code, the tests, and what is still unfinished.

## Where the idea came from

Matthew Berman's video [Claude Opus 5.6 Is the Most Confusing AI I've Ever Used](https://www.youtube.com/watch?v=8uLH3ik23T0) (published 2026-12-21) shows games he built with Claude Opus 5.6. Two of them are browser games that you can play:

- **Rimlight**: a 3v3 street basketball game (from [1:14](https://www.youtube.com/watch?v=8uLH3ik23T0&t=74s)).
- **Moonslam**: a 3v3 arena game in which two teams knock a falling moon into each other's base (from [3:00](https://www.youtube.com/watch?v=8uLH3ik23T0&t=180s)). He says it took one prompt and two follow-ups, and that the follow-ups made it simpler.

Undertow is a new game in the same genre. Before the code was written, both games were played, and their patterns were used as a quality bar: how the menus flow, how hero cards look, the rule line on each arena, the upgrade card at the start, and one hint line that changes with the situation. Undertow reuses no name, character, art, text or code from either game.

## How to play

### Requirements
- A desktop browser (Chrome, Edge, Firefox or Safari).
- A keyboard and a mouse. Touch controls and gamepads are not supported, and on a phone the field is very small.

### Start a match
1. Open https://az9713.github.io/undertow/. You can also download `index.html` and open it from your disk.
2. Press any key or click to pass the title screen.
3. Select **Play**. To see the rules on three picture panels first, select **How it works**.
4. Select a hero with the arrow keys, then press **Enter**. Press **R** to get a random hero. The panel shows the hero's stats, trait, abilities and bio.
5. Select an arena with the arrow keys, then press **Enter**.
6. Press **1**, **2** or **3** to pick an upgrade card. It stays with you for the whole match.
7. Wait for the 3-2-1 countdown. Your hero has a **YOU** marker over it.

### The goal
- Your team is **Breakwater** (cyan). You defend the **left** goal and attack the **right** goal.
- The rival team is **Saltmarsh** (coral).
- The first team to **5 goals** wins.
- A match lasts **3:00**. When the clock stops, the team with more goals wins. If the score is tied, the next goal wins.

### Controls

| Action | Keys | Notes |
|---|---|---|
| Move | **W A S D** or the arrow keys | |
| Aim | Mouse | Without a mouse, you aim in the direction you face. |
| Shoot | **Left-click** or **J** | A low, fast shot. A rival in its path can block it. |
| Pass | **Right-click** or **K** | A lob that flies over players and lands at a teammate. It goes to the teammate nearest to your aim. |
| Tackle dash | **Space** | When you hit the carrier, the ball comes loose and the carrier is stunned. |
| Ability 1 | **Q** | Each hero has a different one. See the hero table below. |
| Ability 2 | **E** | Each hero has a different one. See the hero table below. |
| Pause | **Esc** | The game also pauses when the window loses focus. |
| Sound on or off | **M** | |

To pick up the ball, run over it. You cannot pick up a ball high in the air.

### The screen
- **Top centre:** both team scores, the clock, and the **tide gauge**. The gauge has 4 pips for the tide level, the word **Rising** or **Undertow**, and the seconds to the next change.
- **Under the gauge:** a banner that announces tide events.
- **Bottom left:** your Tackle, Q and E buttons. A sweep shows each cooldown, and the seconds left are printed inside.
- **Bottom centre:** one hint for the current situation. For example, it tells you what to do when you have the ball or when a rival has it, and it warns you when the undertow pulls you.

### The tide
1. The tide moves through the levels **0 → 1 → 2 → 3 → 2 → 1**, and then the cycle repeats. Each step lasts about 13 s.
2. Each stone platform has **1 to 3 notches** (▲) on its corner. When the tide reaches that number, the platform goes underwater. The open floor is always water.
3. Water slows you down, and deeper water slows you more. On dry stone you move at full speed.
4. While the tide **falls**, the gauge says **Undertow**. The drain in the centre then pulls everyone who stands in water, and the loose ball. Deeper water pulls harder.
5. If the drain pulls you in, you are stunned for about 1 second, thrown out, and you drop the ball.
6. If the ball stays in the drain for more than 1.2 s, the drain throws it out in a random direction.

**Warning:** If you stand still in water during the undertow, the drain pulls you in. Near the centre this takes about 2 seconds.

### Heroes

| Hero | Trait (always on) | Q | E |
|---|---|---|---|
| **Otto**, otter | *Slick fur*: water never slows him. | *Belly slide*: a long slide that takes the ball when it hits the carrier. | *Float*: for 1.5 s, nothing can tackle, push or pull him. |
| **Bastion**, crab | *Hard shell*: tackles stun him for half as long. | *Claw snap*: takes the ball from a carrier just in front of him. | *Coral wall*: a short wall in front of him for 4 s. |
| **Lumen**, anglerfish | *Bright hands*: her passes are 25% faster. | *Lure*: pulls a loose ball to her from far away, or takes it from a carrier near her. | *Flash*: stuns rivals near her for 0.9 s. |
| **Gully**, gull | *Long wings*: his shots are 20% faster. | *Swoop*: leaps to the aimed spot, over water, walls and tackles. | *Gust*: a cone of wind that pushes rivals and the loose ball. |
| **Moray**, eel | *Deep born*: faster in deep water, slower on stone. | *Lunge*: a dash that steals the ball. It goes twice as far when he starts in water. | *Whirl*: a whirlpool at the aimed spot that pulls rivals and the ball for 3 s. |
| **Tess**, tortoise | *Ballast*: the undertow, gusts and whirlpools cannot move her. | *Shell spin*: spins for 0.8 s and knocks back everyone she touches. | *Anchor*: she plants for 2.5 s, grows wider and blocks shots. |

### Upgrade cards
Before kickoff you get 3 of these 6 cards and pick one:

| Card | Effect |
|---|---|
| Webbed feet | Water slows you half as much. |
| Long arm | Your shots and passes are 20% faster. |
| Barnacle grip | Tackles stun you 50% shorter. |
| Tide reader | Q and E recharge 25% faster. |
| Quick fins | Your tackle dash recharges 40% faster. |
| Salt legs | You are 10% faster on dry stone. |

### Arenas

| Arena | Time | Rule |
|---|---|---|
| **The Sunken Forum** | Late afternoon | *Drain*: the base rules. |
| **Lantern Steps** | Night | *Spring tide*: the tide turns 30% faster. |
| **Kelp Nave** | Dusk | *Kelp beds*: a player inside kelp is hidden from rivals until they come close. This works for you and against you. |

### Tips
1. When a rival comes near you, pass. A lob flies over the defenders.
2. Look at the notches before the tide rises. They tell you which lanes flood next.
3. When the gauge says **Undertow**, get onto dry stone. You can also use the pull: a loose ball drifts toward the centre.
4. Save your tackle for the ball carrier. It has a cooldown.
5. In Kelp Nave, wait in the kelp near the rival's lane, and tackle when the carrier comes past.

### End of the match
The end screen shows the winner, the score, and the goals and steals of each player. Interceptions count as steals. Select **Rematch**, **New hero** or **Menu**.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: logic, drawing, sound, menus. |
| `selftest.js` | A headless check that runs 15 bot-vs-bot matches in Node. |
| `BRIEF.md` | The design brief that the build agent worked from. |
| `DEV-JOURNEY.html` | How the game was made, step by step, including what went wrong. |
| `shot-play.jpg` | A screenshot of a match. |

## Check that it works

```
node selftest.js
```

The script runs 15 bot-vs-bot matches: 3 arenas × 5 seeds. For each match it checks four things:
- at least one goal is scored;
- the tide reaches all 4 levels;
- the undertow is active at some point;
- the match ends.

When every match passes, it prints `All 15 matches passed` and exits with code 0. When a match fails, it exits with code 1. Each match uses a fixed seed, so it gives the same result on every run.

In the browser, you can also open the console and run `undertowSelfTest()`.

## Limits of version 1
- No online or local multiplayer. Your teammates and rivals are bots.
- No gamepad and no touch controls.
- The sound effects are synthesized, and nobody has listened to them yet.
- Sudden death has not been seen in a real match. Its code path exists.
- Bots often crowd the drain during the undertow.
- The game exposes a debug handle, `window.undertowApp`.

## Credits
- Design and code: Claude Opus 5.5 (Anthropic), working in Claude Code. A main session played the reference games and wrote the brief, and a builder agent wrote and tested `index.html`.
- Inspiration: the Rimlight and Moonslam demos in Matthew Berman's video.
