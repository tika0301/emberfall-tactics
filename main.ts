// SPDX-License-Identifier: MIT
// Emberfall Tactics — make.fun hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: no build step, no network, no assets). This program hands
// the entry in for the best-turn-based-tactics-game bounty: it copies
// game/ and screenshots/ from beside this file into the output directory
// and writes dossier.json there with the vendored make.fun library,
// exactly as the bounty rules describe. Both grader runs write the
// same bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// To play locally, open game/index.html in a browser or serve the folder
// with any static file server, e.g. `python3 -m http.server 8000` and
// then http://localhost:8000/game/.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps, so a local run refuses what the scorer would refuse:
// at most 4 screenshots of 256 KiB each, game/ within 993 entries / 48 MiB,
// no path under game/ over 1000 bytes, dossier text capped by the library.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
