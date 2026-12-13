// SPDX-License-Identifier: MIT
// Emberfall Tactics — hand-in program for the turn-based tactics bounty.
// Node 22, standard library only, plus the vendored make.fun library.
//
// The playable game is game/index.html: a single offline page with no
// build step and no external assets. When the grader runs this file it
// copies game/ and screenshots/ into the output folder and builds
// dossier.json there, following the bounty rules. The output is
// deterministic: two runs produce identical bytes.
//
// Five missions, five heroes, terrain cover and elevation, an AI that
// pathfinds and scores tiles, and a deterministic seed per mission.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by opening game/index.html, or serve this folder with
// `python3 -m http.server 8000` and visit http://localhost:8000/game/.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(root, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Mirror the scoring gate's caps locally so a bad bundle fails here first:
// up to 4 screenshots at 256 KiB each, game/ within 993 files / 48 MiB,
// and no game path longer than 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier not written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
