// NusaStat entrypoint (Node 22, standard library only).
//
// The site itself is plain static files in app/ next to this file: an
// index.html that opens in a browser on a desktop or a phone, with its
// scripts, styles and data held in its own files and nothing loaded over the
// network. This program hands the site in: it copies app/ and screenshots/
// into the output directory and writes dossier.json there, the summary the
// judge reads, using the vendored make.fun library. vendor/makefun-frontend.ts
// must stay exactly as the kit shipped it: the scorer rebuilds the dossier
// with its own copy and compares the two byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(output, { recursive: true });
cpSync(join(root, 'app'), join(output, 'app'), { recursive: true });
mkdirSync(join(output, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(output, 'screenshots'), { recursive: true });
}

// Caps mirror the gate: at most 4 screenshots of 256 KiB each, app/ at most
// 993 files and directories and 16 MiB, and the dossier text at most 160 KiB.
// The run is deterministic: the same repository always writes the same bytes,
// so the grader's two runs agree.
writeFileSync(
  join(output, 'dossier.json'),
  buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('NusaStat handed in to ' + output);
