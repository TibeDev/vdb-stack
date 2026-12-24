#!/usr/bin/env node
/*
  vdb-design font tool - Node 22+, no dependencies.
  library/type.json is the source of every face, weight, tracking and scale.

  node "<skill>/scripts/fonts.mjs" list [--page <kind>] [--json]
  node "<skill>/scripts/fonts.mjs" deal --page <kind> [--brief "trade, mood, material"]
                                    [--serif] [--axis] [--expressive] [--offline]
                                    [--mono] [--limit 3] [--seed <n>] [--json]
  node "<skill>/scripts/fonts.mjs" css --page <kind> --type <id>
                                   [--serif] [--axis] [--mono|--no-mono]
                                   [--offline] [--out <dir>] [--json]

  Kinds: software (apps, AI, dev tools, fintech), tech (hardware, devices),
         gaming, product (physical goods, consumer brands), service (trades,
         clinics, firms), place (cafes, restaurants, hotels, shops, studios).

  deal prints the best pairings for the brief. Take the first. Use the next
  only when the first clashes with the client's brand, photography or words.

  css prints one Google Fonts CSS2 link with the exact families, axes and
  weights, then the :root token block. Link font.css or keep OFL.txt when
  --out copies a bundled pairing from assets/fonts into <dir>/fonts/.
  --serif is required for serif and slab pairings. Serif is never dealt
  without an explicit request.
*/
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.dirname(here);
const catalogue = JSON.parse(fs.readFileSync(path.join(skill, 'library', 'type.json'), 'utf8'));
const PAGES = ['software', 'tech', 'gaming', 'product', 'service', 'place'];
const SERIF = new Set(['serif', 'slab']);
const TECH = new Set(['software', 'tech', 'gaming']);
const FALLBACK = {
  pixel: 'ui-monospace, monospace',
  'mono-voice': 'ui-monospace, monospace',
  hand: 'cursive, system-ui, sans-serif',
  slab: 'Georgia, serif',
  blackletter: 'Georgia, serif',
  serif: 'Georgia, serif'
};
const DEFAULT_MONO = { family: 'JetBrains Mono', w: [400, 500] };
const STOP = new Set(['with', 'that', 'this', 'from', 'have', 'your', 'their', 'into', 'over', 'want', 'wanting', 'like', 'make', 'made', 'more', 'than', 'then', 'they', 'them', 'will', 'must', 'should', 'brand', 'brands', 'website', 'site', 'page', 'design', 'good', 'great', 'clean', 'modern', 'nice']);

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (k, d) => {
  const i = args.indexOf('--' + k);
  return i < 0 ? d : (args[i + 1] !== undefined && !args[i + 1].startsWith('--') ? args[i + 1] : true);
};
const has = k => args.includes('--' + k);
const json = has('json');

if (!cmd || has('help') || cmd === '-h') {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n\/\*/, '').trim());
  process.exit(cmd ? 0 : 1);
}

function fail(msg) {
  console.error('fonts: ' + msg);
  process.exit(2);
}

function pageArg(required = true) {
  const page = opt('page');
  if (!page) {
    if (required) fail(`--page <${PAGES.join('|')}> is required`);
    return '';
  }
  if (!PAGES.includes(page)) fail(`unknown --page ${page}; use ${PAGES.join('|')}`);
  return page;
}

const expressive = t => t.temper === 'expressive';
const serifType = t => SERIF.has(t.class);
const bundled = t => Array.isArray(t.bundle) && t.bundle.length > 0;
const suits = (t, page) => page === 'place' ? !!t.place : (t.kinds?.[page] || 0) > 0;
const kindWeight = (t, page) => page === 'place' ? 1 : (t.kinds?.[page] || 1);
const displayWeight = (t, page) => t.display.fixedWeight || (TECH.has(page) ? t.display.tech : 400) || 400;
const clamp = (v, low, high) => Math.max(low, Math.min(high, v));

function monoOf(t, page) {
  if (has('offline') || has('no-mono')) return null;
  const placePage = page === 'place';
  if (placePage) return null;
  if (TECH.has(page) || has('mono')) return t.mono || DEFAULT_MONO;
  return null;
}

function stack(font, cls) {
  return `"${font.family}", ${FALLBACK[cls] || 'system-ui, sans-serif'}`;
}

function axisValue(range) {
  return range[0] === range[1] ? String(range[0]) : range[0] + '..' + range[1];
}

function isLower(x) {
  return x[0] === x[0].toLowerCase();
}

function axisOrder(a, b) {
  if (isLower(a) !== isLower(b)) return isLower(a) ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

function fontLink(t, page, roles) {
  const families = new Map();
  const add = (f, isDisplay) => {
    if (!f) return;
    const e = families.get(f.family) || { axes: {}, statics: new Set(), variable: false };
    families.set(f.family, e);
    if (f.w) {
      e.variable = true;
      const w = isDisplay && t.display.letters === 'wght' ? [f.w[0], 700] : f.w;
      const put = (key, range) => {
        const cur = e.axes[key];
        e.axes[key] = cur ? [Math.min(cur[0], range[0]), Math.max(cur[1], range[1])] : range;
      };
      put('wght', w);
      for (const key of ['wdth', 'opsz', 'SOFT', 'WONK']) if (f[key]) put(key, f[key]);
    } else if (f.s?.length) {
      f.s.forEach(v => e.statics.add(v));
    }
    if (isDisplay && !f.w && f.fixedWeight) e.statics.add(f.fixedWeight);
  };
  for (const [role, f] of Object.entries(roles)) add(f, role === 'display');
  const parts = [];
  for (const [name, e] of families) {
    const nm = name.replace(/ /g, '+');
    if (e.variable) {
      const keys = Object.keys(e.axes).sort(axisOrder);
      parts.push(`${nm}:${keys.join(',')}@${keys.map(k => axisValue(e.axes[k])).join(',')}`);
    } else if (e.statics.size) {
      parts.push(`${nm}:wght@${[...e.statics].sort((a, b) => a - b).join(';')}`);
    } else {
      parts.push(nm);
    }
  }
  return 'https://fonts.googleapis.com/css2?' + parts.map(p => 'family=' + p).join('&') + '&display=swap';
}

function typeDetails(t, page) {
  const d = t.display;
  const expressiveType = expressive(t);
  const open = !!d.caps || t.class === 'pixel';
  const low = expressiveType ? -0.045 : -0.02;
  const high = open ? 0.06 : 0;
  const tracking = v => clamp(v ?? d.tracking ?? 0, low, high);
  const mono = monoOf(t, page);
  const roles = { display: d, text: t.text, ...(mono ? { mono } : {}) };
  const tokens = [
    `  --font-display: ${stack(d, t.class)};`,
    `  --font-text: ${stack(t.text, 'plain')};`,
    ...(mono ? [`  --font-mono: ${stack(mono, 'plain')};`] : []),
    `  --display-weight: ${displayWeight(t, page)};`,
    `  --display-tracking: ${tracking(d.tracking)}em;`,
    `  --display-tracking-xl: ${tracking(d.trackingXl ?? d.tracking)}em;`,
    ...((page === 'place' ? '100%' : (d.stretch || '100%')) !== '100%' ? [`  --display-stretch: ${page === 'place' ? '100%' : d.stretch};`] : []),
    ...(d.axes ? [`  --display-axes: ${d.axes};`] : []),
    ...((page === 'place' ? 1 : (d.scale || 1)) !== 1 ? [`  --ly-scale: ${page === 'place' ? 1 : d.scale};`] : []),
    ...(expressiveType ? [`  --display-class: ${t.class};`] : []),
    ...(d.caps ? ['  --display-case: uppercase;'] : []),
    ...(d.grid ? [`  --display-grid: ${d.grid}px;`] : []),
    '  --text-weight: 400;',
    '  --label-weight: 500;'
  ];
  const css = `:root {\n${tokens.join('\n')}\n}`;
  return {
    id: t.id,
    class: t.class,
    families: `${d.family} / ${t.text.family}${mono ? ' / ' + mono.family : ''}`,
    mono: mono?.family || null,
    displayWeight: displayWeight(t, page),
    tracking: tracking(d.tracking),
    trackingXl: tracking(d.trackingXl ?? d.tracking),
    stretch: page === 'place' ? '100%' : (d.stretch || '100%'),
    scale: page === 'place' ? 1 : (d.scale || 1),
    googleLink: fontLink(t, page, roles),
    css,
    tokens,
    bundled: bundled(t),
    bundle: t.bundle || [],
    moods: t.moods || [],
    suits: t.suits || '',
    avoid: t.avoid || '',
    monoFamily: mono?.family || null
  };
}

function linkHtml(url) {
  return `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="${url}" rel="stylesheet">`;
}

function hashRank(seed, key) {
  return parseInt(createHash('sha1').update(seed + '|' + key).digest('hex').slice(0, 8), 16);
}

const overusedSet = new Set(catalogue.overused.map(s => s.toLowerCase()));

function eligible(t, page, flags) {
  if (!suits(t, page)) return false;
  if (flags.serif && !serifType(t)) return false;
  if (!flags.serif && serifType(t)) return false;
  if (flags.axis && !(t.display.w || t.display.s?.length > 1 || expressive(t))) return false;
  if (flags.expressive && !expressive(t)) return false;
  if (!flags.expressive && expressive(t)) return false;
  if (flags.offline && !bundled(t)) return false;
  return true;
}

function scorePairing(t, page, brief, seed) {
  const words = brief.toLowerCase().match(/[a-z0-9]+/g) || [];
  const useful = words.filter(w => w.length >= 4 && !STOP.has(w));
  const haystack = [t.id, t.class, t.suits, ...(t.moods || []), ...(t.cues || [])].join(' ').toLowerCase();
  let matches = 0;
  for (const w of useful) if (haystack.includes(w)) matches++;
  const kind = kindWeight(t, page);
  const rare = overusedSet.has(t.display.family.toLowerCase()) ? -4 : 0;
  return kind * 10 + matches * 6 + rare + (t.suits ? 0.1 : 0) + hashRank(String(seed), page + '|' + brief + '|' + t.id) / 2 ** 40;
}

const scriptRef = '<skill>/scripts/fonts.mjs';

if (cmd === 'list') {
  const page = pageArg(false);
  const rows = catalogue.pairings.filter(t => !page || suits(t, page));
  if (json) {
    console.log(JSON.stringify(rows.map(t => ({
      id: t.id,
      class: t.class,
      families: typeDetails(t, page || 'software').families,
      displayWeight: typeDetails(t, page || 'software').displayWeight,
      moods: t.moods || [],
      suits: t.suits || '',
      bundled: bundled(t),
      serif: serifType(t),
      expressive: expressive(t)
    })), null, 2));
  } else {
    console.log(`Pairings${page ? ' for ' + page : ''} (${rows.length}):`);
    for (const t of rows) {
      const d = t.display;
      const fam = `${d.family} / ${t.text.family}${t.mono ? ' / ' + t.mono.family : ''}`;
      const tags = [t.class, serifType(t) ? 'serif: --serif' : '', expressive(t) ? 'expressive' : '', bundled(t) ? 'bundled' : ''].filter(Boolean).join(', ');
      console.log(`  ${t.id.padEnd(16)} ${fam.padEnd(38)} ${tags}\n      ${t.suits || ''}${t.avoid ? ' Avoid: ' + t.avoid : ''}`);
    }
  }
  process.exit(0);
}

if (cmd === 'deal') {
  const page = pageArg(true);
  const brief = String(opt('brief', ''));
  const flags = { serif: has('serif'), axis: has('axis'), expressive: has('expressive'), offline: has('offline') };
  const limit = Math.max(1, Math.min(8, Number(opt('limit', 3)) || 3));
  const seed = String(opt('seed', 'vdb-design'));
  let pool = catalogue.pairings.filter(t => eligible(t, page, flags));
  if (!pool.length) fail(`no pairings for --page ${page} with those flags`);
  pool = pool.map(t => ({ t, score: scorePairing(t, page, brief, seed) }))
    .sort((a, b) => b.score - a.score || a.t.id.localeCompare(b.t.id))
    .map(x => x.t);
  const chosen = pool.slice(0, limit);
  if (json) {
    console.log(JSON.stringify(chosen.map(t => ({
      ...typeDetails(t, page),
      note: `node "${scriptRef}" css --page ${page} --type ${t.id}${flags.serif ? ' --serif' : ''}${flags.offline ? ' --offline --out ./assets' : ''}`
    })), null, 2));
    process.exit(0);
  }
  console.log(`Deal for ${page}${brief ? ' ("' + brief + '")' : ''}. Take the first. Use the next only when the first clashes with the brand, photography or words.`);
  chosen.forEach((t, i) => {
    const d = typeDetails(t, page);
    console.log(`${i + 1}. ${t.id} - ${d.families} (${t.class}; display ${d.displayWeight}; tracking ${d.tracking}em)`);
    console.log(`   ${t.suits || ''}`);
    if (t.avoid) console.log(`   avoid: ${t.avoid}`);
    console.log(`   node "${scriptRef}" css --page ${page} --type ${t.id}${flags.serif ? ' --serif' : ''}${flags.offline ? ' --offline --out ./assets' : ''}`);
  });
  process.exit(0);
}

if (cmd === 'css') {
  const page = pageArg(true);
  const id = opt('type');
  if (typeof id !== 'string' || !id) fail(`--type <id> is required; see list`);
  const t = catalogue.pairings.find(x => x.id === id);
  if (!t) fail(`unknown --type ${id}; ids: ${catalogue.pairings.map(x => x.id).join(', ')}`);
  if (serifType(t) && !has('serif')) fail(`${id} is a ${t.class} pairing: add --serif when the client asks for a classic or editorial face`);
  if (expressive(t) && !has('expressive')) fail(`${id} is an expressive display face: add --expressive for a lively, poster-like page`);
  if (!suits(t, page)) {
    const fits = PAGES.filter(p => suits(t, p));
    console.error(`fonts: note: ${id} is not listed for ${page}; its listed kinds: ${fits.join(', ') || 'none'}`);
  }
  const offline = has('offline');
  const out = opt('out');
  if (offline && !out) fail('--offline needs --out <dir> so the bundled font files land in the project');
  if (out && typeof out !== 'string') fail('--out needs a directory');
  if (offline && !bundled(t)) fail(`${id} has no bundled font files; deal with --offline, or use the Google Fonts link`);
  if (out && !bundled(t)) fail(`${id} has no bundled font files; omit --out and use the Google Fonts link`);

  const details = typeDetails(t, page);
  let html;
  let copied = [];
  if (out) {
    const outDir = path.resolve(out);
    for (const slug of t.bundle) {
      const src = path.join(skill, 'assets', 'fonts', slug);
      const dst = path.join(outDir, 'fonts', slug);
      fs.mkdirSync(dst, { recursive: true });
      for (const file of ['latin.woff2', 'font.css', 'OFL.txt']) {
        fs.copyFileSync(path.join(src, file), path.join(dst, file));
      }
      copied.push(slug);
    }
    const localLinks = t.bundle.map(slug => `<link rel="stylesheet" href="fonts/${slug}/font.css">`);
    if (details.mono && !offline) {
      const monoUrl = fontLink(t, page, { mono: t.mono || DEFAULT_MONO });
      localLinks.push(`<!-- mono is not bundled: Google Fonts supplies ${details.mono} -->`, `<link href="${monoUrl}" rel="stylesheet">`);
    }
    html = localLinks.join('\n');
    if (offline) {
      const filtered = details.tokens.filter(line => !line.includes('--font-mono'));
      details.tokens = filtered;
      details.css = `:root {\n${filtered.join('\n')}\n}`;
      details.mono = null;
      details.families = `${t.display.family} / ${t.text.family}`;
    }
  } else {
    html = linkHtml(details.googleLink);
  }
  if (json) {
    console.log(JSON.stringify({ ...details, html, copied, path: out || null }, null, 2));
    process.exit(0);
  }
  console.log(`${t.id} for ${page} - ${details.families}`);
  console.log('');
  console.log(html);
  console.log('');
  console.log(details.css);
  if (copied.length) {
    console.log(`\nCopied bundled fonts to ${path.join(out, 'fonts')}: ${copied.join(', ')}. Keep OFL.txt with each font folder.`);
  }
  if (bundled(t) && !out) {
    console.log(`\nOffline option: node "${scriptRef}" css --page ${page} --type ${t.id}${has('serif') ? ' --serif' : ''} --out ./assets`);
  }
  process.exit(0);
}

fail(`unknown command ${cmd}; use list, deal or css`);
