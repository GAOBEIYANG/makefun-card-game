// Emberfall Duels — entry program for the make.fun "best card game" bounty.
//
// The game itself is the static site under game/ (a single self-contained
// index.html: no build step, no library, no network request). This program
// hands it in: it copies game/ and screenshots/ next to this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and
// writes dossier.json there with the vendored make.fun library, so the judge
// reads the same summary the scorer will build.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by opening game/index.html in a desktop browser, or serve the
// folder with any static file server.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: the dossier text budget shapes the
// bytes; the rest refuse an entry the scorer would refuse anyway (more than
// 4 screenshots or one over 256 KiB, an oversized game/ tree).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Preflight the screenshots before copying anything: the bounty wants 3 or 4
// real renders, each at most 256 KiB. Catching a missing or oversized shot
// here gives a one-line reason instead of a dossier refusal after the copy.
function preflightScreenshots(): void {
  const dir = join(here, 'screenshots');
  const shots = existsSync(dir)
    ? readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()
    : [];
  if (shots.length < 3 || shots.length > caps.screenshots.max) {
    throw new Error(`screenshots/: expected 3-${caps.screenshots.max} images, found ${shots.length}`);
  }
  for (const shot of shots) {
    const bytes = statSync(join(dir, shot)).size;
    if (bytes > caps.screenshots.max_bytes) {
      throw new Error(`screenshots/${shot}: ${bytes} bytes, over the ${caps.screenshots.max_bytes} cap`);
    }
  }
}

function handIn(): void {
  preflightScreenshots();
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes) to ${out}`);
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    // A refusal names the path and the cap it broke; surface it verbatim so a
    // local run shows exactly what to shrink before submitting.
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
