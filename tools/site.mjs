/* Makes the pages inside the apps from the site's own files: www/ for Android, and ios/Corkboard/www for the iPhone.
   node tools/site.mjs [the site's folder]   (or SITE=<folder>; ../corkboard unless given)
   The site's files are copied as they are. Only the pages themselves change: the app's own styles and script go in, what's for search
   engines and browsers comes out, and each page's scripts become one file, as a phone hands them over one at a time. */
import {cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {execSync} from 'node:child_process';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), '..'), SITE = resolve(process.argv[2] || process.env.SITE || join(HERE, '..', 'corkboard'));
if (!existsSync(join(SITE, 'index.html'))) { console.error(`No site in ${SITE}`); process.exit(1); }

async function make(OUT, {layer, pages, extra, target}) {
  rmSync(OUT, {recursive: true, force: true});
  mkdirSync(join(OUT, 'app'), {recursive: true});
  for (const f of ['fonts', 'games', 'mp', 'site', 'favicon.svg']) cpSync(join(SITE, f), join(OUT, f), {recursive: true});
  const used = new Set();   // scripts that are in a page's one file, and needn't be here a second time
  for (const f of pages) {
    let s = readFileSync(join(SITE, f), 'utf8');
    const swap = (from, to) => { if (!from.test(s)) throw new Error(`${f}: couldn't find ${from}`); s = s.replace(from, to); };
    swap(/<meta name="viewport" content="[^"]*">/, '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
    s = s.replace(/^<(?:meta (?:property="og:|name="(?:twitter|robots|description))|link rel="(?:canonical|manifest|apple-touch-icon)").*\n/gm, '');
    swap(/<\/head>/, `<link rel="stylesheet" href="app/${layer}.css">\n<script src="app/${layer}.js"></script>\n</head>`);
    // Every script on the site is a function that runs itself, so they can follow each other in one file
    const all = [], tag = /<script src="((?:site|games|mp)\/[^"?]+)[^"]*"><\/script>\n|<script>(mp\.modes = \[\];)<\/script>\n/g, body = s.indexOf('<body>');
    let last = '';
    s = s.slice(0, body) + s.slice(body).replace(tag, (x, src, own) => { if (src) used.add(src); all.push(src ? `// ${src}\n${readFileSync(join(SITE, src), 'utf8')}` : own); last = x; return last === x ? '\0' : ''; });
    const js = `app/${f.replace('.html', '')}.js`, at = s.lastIndexOf('\0');
    if (all.length) { s = (s.slice(0, at) + `<script src="${js}"></script>\n` + s.slice(at + 1)).replace(/\0/g, ''); writeFileSync(join(OUT, js), all.join('\n;\n') + '\n'); }
    writeFileSync(join(OUT, f), s);
  }
  for (const f of used) rmSync(join(OUT, f));
  for (const f of [`${layer}.css`, ...extra]) cpSync(join(HERE, 'src', f), join(OUT, 'app', f));
  await build({entryPoints: [join(HERE, 'src', `${layer}.js`)], outfile: join(OUT, 'app', `${layer}.js`), bundle: true, format: 'iife', target, legalComments: 'inline', logLevel: 'warning'});
  writeFileSync(join(OUT, 'app', 'from.txt'), `The site at ${from || 'an unknown version'}\n`);
}

// Which version of the site this is, for looking back
let from = '';
try { from = execSync('git log -1 --format="%h %cs"', {cwd: SITE, encoding: 'utf8'}).trim(); if (execSync('git status --porcelain', {cwd: SITE, encoding: 'utf8'}).trim()) from += ', with changes'; } catch (e) {}
await make(join(HERE, 'www'), {layer: 'app', pages: ['index.html', 'multiplayer.html', 'privacy.html', 'traffic.html'], extra: ['old.html'], target: ['chrome123']});
await make(join(HERE, 'ios', 'Corkboard', 'www'), {layer: 'iphone', pages: ['index.html', 'multiplayer.html', 'privacy.html'], extra: ['card.html', 'card.js'], target: ['safari18']});
console.log(`The pages are made from the site at ${from || SITE}`);
