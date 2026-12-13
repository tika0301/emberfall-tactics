# Emberfall Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/tika0301/emberfall-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/tika0301/emberfall-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

An original, fully offline turn-based tactics game in a single HTML file.
Lead a squad of five heroes through a five-mission campaign against goblins,
wargs, shamans and Warlord Brakk. No build step, no assets, no network —
open `game/index.html` in any modern browser and you are already in battle.

## How to play

- Each hero gets **one move** (blue tiles) and **one action** per round.
- Click a hero, click a glowing tile to move, then click a red-ringed foe to
  attack. Hover any foe to preview hit chance and damage before committing.
- **Undo move** works until the hero takes an action.
- Melee defenders who survive **counterattack** at half strength, so soften
  targets with ranged heroes first.
- Keyboard: `Tab` next hero, `WASD`/arrows cursor, `Enter` confirm,
  `Q` ability, `Space` wait, `E` end turn, `Esc` cancel. Touch works too.

## The squad

| Hero | Class | Role | Signature ability |
| --- | --- | --- | --- |
| Ser Aldric | Knight | Tank, melee | **Shield Bash** — stun an adjacent foe |
| Wren | Archer | Long range (4) | **Volley** — 3×3 arrow rain, always hits |
| Ilya | Mage | Burst damage | **Fireball** — 3×3 explosion + burning |
| Sable | Rogue | Fastest mover | **Shadowstep** — teleport, +6 next strike |
| Sister Noor | Cleric | Support | **Mend** — heal an ally for 14 |

Abilities have individual cooldowns shown on the gold button.

## Terrain matters

- **Forest** — +25% cover against attacks, costs 2 movement to enter.
- **Hill** — +15% hit chance and +2 damage when attacking downhill.
- **Water** — impassable. **Walls** — block movement and line of sight.
- **Roads** — cheap to cross, no cover. **Golden gate** — mission objective.

## Campaign

Five hand-designed missions with distinct objectives: eliminate, survive
5 rounds, race to the gate, protect Elder Mira, and bring down the boss
Warlord Brakk (watch for his area slam when heroes cluster). Winning unlocks
the next mission; progress persists in `localStorage`.

## Enemy AI

Foes pathfind with Dijkstra over real terrain costs (forests are slow, walls
and water block, enemies block passage). Each foe scores every reachable
tile × target pair by expected damage, kill value, target priority (the
healer and Elder Mira are prized), cover/high ground, and exposure to hero
counterattack range. Shamans mend wounded allies; the Warlord slams
clustered heroes; stunned and burning states tick down per round.

## Deterministic seeds & difficulty

All gameplay randomness flows through a seeded PRNG (mulberry32). Type any
seed, or use the **daily seed**, and the same seed + difficulty always
replays the same battle — ideal for rematches and challenges. Three
difficulties (Story / Heroic / Legend) scale enemy health.

## Presentation

Canvas-rendered vector sprites per class (no emoji, no image assets),
smooth gliding movement, attack lunges, particles, floating damage numbers,
health bars, action-point pips, initiative strip, battle log, animated
water, and a tiny WebAudio synth for sound effects with a mute toggle.

## Running locally

Open `game/index.html` directly, or serve the folder:

```sh
node --experimental-strip-types main.ts   # http://localhost:8787
```

`main.ts` is a dependency-free Node stdlib static server for `game/`.
