import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const shell = path.join(dist, 'index.html');

const routes = [
  '/',
  '/remont-kvartir',
  '/kosmeticheskiy-remont',
  '/kapitalnyy-remont',
  '/remont-ofisov',
  '/remont-domov',
  '/elektromontazh',
  '/santehnika',
  '/dizajn-proekt',
  '/pereplanirovka',
  '/privacy',
  '/remont-odnokomnatnoj-kvartiry',
  '/remont-dvuhkomnatnoj-kvartiry',
  '/remont-trehkomnatnoj-kvartiry',
  '/remont-v-novostrojke',
  '/remont-vtorichki',
  '/remont-v-hrushhevke',
  '/remont-vannoj',
  '/remont-kuhni',
  '/remont-sanuzla',
  '/remont-balkona',
  '/remont-spalni',
  '/remont-gostinoj',
  '/remont-prihozhej',
  '/remont-pod-klyuch-cena',
  '/remont-kvartir-kievskij-rajon',
  '/remont-kvartir-zheleznodorozhnyj-rajon',
  '/remont-kvartir-centralnyj-rajon',
  '/remont-v-zhk-krymskij',
  '/remont-v-zhk-predgore',
  '/remont-v-zhk-nebesa',
  '/remont-v-zhk-solnechnyj',
  '/blog/skolko-stoit-remont-kvartiry',
  '/blog/kosmeticheskij-ili-kapitalnyj-remont',
  '/blog/kak-vybrat-podryadchika',
  '/blog/chto-vhodit-v-smetu',
  '/blog/sroki-remonta-kvartiry',
  '/blog/remont-v-novostrojke-pod-klyuch',
  '/blog/remont-vtorichki-s-chego-nachat',
  '/blog/kak-podgotovit-kvartiru-k-remontu',
  '/blog/vybor-materialov-dlya-remonta',
  '/blog/etapy-remonta-kvartiry-pod-klyuch',
  '/o-kompanii',
  '/kontakty',
  '/ceny',
  '/uslugi',
  '/stati',
];

if (!fs.existsSync(shell)) {
  console.warn('[prerender] dist/index.html не найден — сначала соберите сайт (vite build)');
  process.exit(0);
}

const browserCandidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);

const executablePath = browserCandidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.warn('[prerender] Chrome/Edge не найден — пререндер пропущен');
  process.exit(0);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  let file = path.join(dist, decodeURIComponent(url.pathname));
  if (url.pathname.endsWith('/')) {
    file = path.join(file, 'index.html');
  }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = shell;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const results = new Map();

for (const route of routes) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  try {
    let loaded = false;
    for (let attempt = 0; attempt < 2 && !loaded; attempt++) {
      try {
        await page.goto(`http://127.0.0.1:${port}${route}`, {
          waitUntil: 'domcontentloaded',
          timeout: 90000,
        });
        loaded = true;
      } catch (e) {
        if (attempt === 1) throw e;
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
    await page.waitForSelector('h1', { timeout: 15000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 800));
    const html = await page.evaluate(
      () => '<!doctype html>\n' + document.documentElement.outerHTML
    );
    results.set(route, html);
    console.log('[prerender] ok', route);
  } catch (e) {
    console.warn('[prerender] ошибка на', route, '—', e.message);
  } finally {
    await page.close();
  }
}

await browser.close();
server.close();

for (const [route, html] of results) {
  // Чиним base: убираем локальный адрес пререндер-сервера из прелоада lazy-чанков.
  const fixed = html.replaceAll(`http://127.0.0.1:${port}/`, '/');
  const out =
    route === '/'
      ? shell
      : path.join(dist, route.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, fixed, 'utf8');
  console.log('[prerender] saved', route, '->', path.relative(root, out));
}
