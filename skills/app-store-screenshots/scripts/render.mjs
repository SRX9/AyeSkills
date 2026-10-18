#!/usr/bin/env node
// Renders store screenshot HTML files to upload-ready PNGs.
//
//   node render.mjs <html file or folder>... [--out <dir>] [--channel chrome|msedge]
//
// Each HTML file declares its sizes in a meta tag:
//   <meta name="screenshot" content="1320x2868 1206x2622">
// The first size is the design canvas. Every listed size is exported, scaled from
// that canvas with CSS zoom. Output:
//   <out>/<W>x<H>/<file>.png   RGB, no alpha channel, exact pixel size
//   <out>/overview-<W>x<H>.png all screens of one canvas size in a row, small,
//                              roughly how a shopper sees them in search results
//
// Needs Node 18+ and Playwright, resolved from the current folder first:
//   npm i -D playwright && npx playwright install chromium
// Or skip the browser download and use an installed one: --channel chrome / msedge

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const DEFAULT_SIZES = '1320x2868 1206x2622';
const THUMB_WIDTH = 300;

function fail(msg) {
  console.error(`render: ${msg}`);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { inputs: [], out: null, channel: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') args.out = argv[++i];
    else if (a === '--channel') args.channel = argv[++i];
    else if (a === '-h' || a === '--help') {
      console.log('node render.mjs <html file or folder>... [--out <dir>] [--channel chrome|msedge]');
      process.exit(0);
    } else args.inputs.push(a);
  }
  if (!args.inputs.length) fail('give at least one .html file or folder');
  args.out = path.resolve(args.out ?? 'out');
  return args;
}

function collectHtml(inputs) {
  const files = [];
  const walk = (p) => {
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const name of fs.readdirSync(p).sort()) walk(path.join(p, name));
    } else if (/\.html?$/i.test(p) && !path.basename(p).startsWith('_')) {
      files.push(path.resolve(p));
    }
  };
  for (const input of inputs) {
    if (!fs.existsSync(input)) fail(`not found: ${input}`);
    walk(input);
  }
  if (!files.length) fail('no .html files found');
  return files;
}

function parseSizes(html, file) {
  const m = html.match(/<meta\s+name=["']screenshot["']\s+content=["']([^"']+)["']/i);
  const sizes = (m ? m[1] : DEFAULT_SIZES).trim().split(/\s+/).map((s) => {
    const mm = s.match(/^(\d+)x(\d+)$/);
    if (!mm) fail(`${file}: bad size "${s}" in <meta name="screenshot">, expected WxH`);
    return { w: Number(mm[1]), h: Number(mm[2]) };
  });
  return sizes;
}

async function loadPlaywright() {
  const fromCwd = createRequire(path.join(process.cwd(), 'noop.js'));
  for (const name of ['playwright', 'playwright-core']) {
    try {
      const mod = await import(pathToFileURL(fromCwd.resolve(name)).href);
      return mod.chromium ? mod : mod.default;
    } catch {}
    try {
      const mod = await import(name);
      return mod.chromium ? mod : mod.default;
    } catch {}
  }
  fail('Playwright not found. Run: npm i -D playwright && npx playwright install chromium');
}

async function launch(pw, channel) {
  const attempts = channel ? [{ channel }] : [{}, { channel: 'chrome' }, { channel: 'msedge' }];
  let lastErr;
  for (const opts of attempts) {
    try {
      return await pw.chromium.launch(opts);
    } catch (e) {
      lastErr = e;
    }
  }
  fail(
    'could not start a browser. Run: npx playwright install chromium (or pass --channel chrome|msedge)\n' +
      String(lastErr?.message ?? lastErr).split('\n')[0],
  );
}

// --- PNG: drop the alpha channel (App Store and Play reject alpha) -----------

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function readPng(buf) {
  let pos = 8;
  let ihdr;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('latin1', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') ihdr = data;
    else if (type === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  return {
    width: ihdr.readUInt32BE(0),
    height: ihdr.readUInt32BE(4),
    depth: ihdr[8],
    colorType: ihdr[9],
    interlace: ihdr[12],
    idat: Buffer.concat(idat),
  };
}

function stripAlpha(buf) {
  const png = readPng(buf);
  if (png.colorType === 2) return buf;
  if (png.colorType !== 6 || png.depth !== 8 || png.interlace !== 0) {
    fail(`unexpected PNG format (color type ${png.colorType}, depth ${png.depth})`);
  }
  const { width: w, height: h } = png;
  const raw = zlib.inflateSync(png.idat);
  const stride = w * 4;
  const out = Buffer.alloc((w * 3 + 1) * h);
  let prev = Buffer.alloc(stride);
  let cur = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const rowStart = y * (stride + 1);
    const filter = raw[rowStart];
    for (let x = 0; x < stride; x++) {
      const a = x >= 4 ? cur[x - 4] : 0;
      const b = prev[x];
      const c = x >= 4 ? prev[x - 4] : 0;
      let v = raw[rowStart + 1 + x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
    const o = y * (w * 3 + 1);
    for (let x = 0; x < w; x++) {
      const alpha = cur[x * 4 + 3];
      for (let k = 0; k < 3; k++) {
        // Composite any transparency onto white so nothing turns black.
        out[o + 1 + x * 3 + k] = Math.round((cur[x * 4 + k] * alpha + 255 * (255 - alpha)) / 255);
      }
    }
    [prev, cur] = [cur, prev];
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  return Buffer.concat([
    buf.subarray(0, 8),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(out, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// --- render ------------------------------------------------------------------

async function settle(page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.images];
    await Promise.all(
      imgs.map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))),
    );
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src'));
  });
}

async function renderFile(browser, file, outDir) {
  const html = fs.readFileSync(file, 'utf8');
  const sizes = parseSizes(html, file);
  const design = sizes[0];
  const base = path.basename(file).replace(/\.html?$/i, '');
  const written = [];
  for (const size of sizes) {
    const page = await browser.newPage({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    const zoom = size.w / design.w;
    if (zoom !== 1) await page.addStyleTag({ content: `html { zoom: ${zoom}; }` });
    const broken = await settle(page);
    if (broken.length) console.warn(`  ! ${base}: image failed to load: ${broken.join(', ')}`);
    const png = stripAlpha(await page.screenshot({ type: 'png' }));
    await page.close();
    const info = readPng(png);
    if (info.width !== size.w || info.height !== size.h) {
      fail(`${base}: got ${info.width}x${info.height}, expected ${size.w}x${size.h}`);
    }
    const dir = path.join(outDir, `${size.w}x${size.h}`);
    fs.mkdirSync(dir, { recursive: true });
    const dest = path.join(dir, `${base}.png`);
    fs.writeFileSync(dest, png);
    written.push({ size, dest, isDesign: size === design });
    console.log(`  ${path.relative(process.cwd(), dest)}`);
  }
  return written;
}

async function renderOverview(browser, outDir, size, files) {
  const thumbH = Math.round((THUMB_WIDTH * size.h) / size.w);
  const gap = 24;
  const pad = 48;
  const label = 40;
  const width = pad * 2 + files.length * THUMB_WIDTH + (files.length - 1) * gap;
  const height = pad * 2 + thumbH + label;
  const items = files
    .map((f) => {
      const rel = path.relative(outDir, f).split(path.sep).join('/');
      return `<figure><img src="${encodeURI(rel)}"><figcaption>${path.basename(f, '.png')}</figcaption></figure>`;
    })
    .join('');
  const page = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;background:#F2F2F7;font:500 18px system-ui,sans-serif;color:#6B6B70}
    main{display:flex;gap:${gap}px;padding:${pad}px}
    figure{margin:0;width:${THUMB_WIDTH}px}
    img{display:block;width:${THUMB_WIDTH}px;height:${thumbH}px;border-radius:22px}
    figcaption{margin-top:12px;text-align:center}
  </style><main>${items}</main>`;
  const tmp = path.join(outDir, '_overview.html');
  fs.writeFileSync(tmp, page);
  const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await p.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await settle(p);
  const dest = path.join(outDir, `overview-${size.w}x${size.h}.png`);
  fs.writeFileSync(dest, stripAlpha(await p.screenshot({ type: 'png' })));
  await p.close();
  fs.unlinkSync(tmp);
  console.log(`  ${path.relative(process.cwd(), dest)}`);
}

const args = parseArgs(process.argv.slice(2));
const files = collectHtml(args.inputs);
const pw = await loadPlaywright();
const browser = await launch(pw, args.channel);
try {
  const byCanvas = new Map();
  for (const file of files) {
    console.log(path.relative(process.cwd(), file));
    for (const w of await renderFile(browser, file, args.out)) {
      if (!w.isDesign) continue;
      const key = `${w.size.w}x${w.size.h}`;
      if (!byCanvas.has(key)) byCanvas.set(key, { size: w.size, files: [] });
      byCanvas.get(key).files.push(w.dest);
    }
  }
  console.log('overview');
  for (const { size, files: pngs } of byCanvas.values()) {
    await renderOverview(browser, args.out, size, pngs);
  }
} finally {
  await browser.close();
}
