// Reads the built site in dist/. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const DIST = 'dist';
const files = readdirSync(DIST, { recursive: true }).map(String);
const pages = files.filter((f) => f.endsWith('.html')).map((file) => ({ file, html: readFileSync(join(DIST, file), 'utf8') }));
const content = pages.filter((p) => p.html.includes('<main'));
const page = (path) => readFileSync(join(DIST, path, 'index.html'), 'utf8');
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');

test('every page exists in English, French and Arabic', () => {
  const list = ['', 'cv', 'projects', 'projects/ghostdesk', 'projects/bookreader', 'projects/textmorph', 'projects/sabil'];
  for (const path of list) for (const lang of ['', 'fr', 'ar']) assert.ok(existsSync(join(DIST, lang, path, 'index.html')), `${lang}/${path}`);
});

test('language and direction are set on every page', () => {
  for (const { file, html } of content) {
    const lang = file.startsWith('ar/') ? 'ar' : file.startsWith('fr/') ? 'fr' : 'en';
    assert.match(html, new RegExp(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`), file);
  }
});

test('internal links, images and scripts all resolve', () => {
  const missing = new Set();
  for (const { file, html } of pages) {
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
      const path = join(DIST, url);
      if (!existsSync(path) || (statSync(path).isDirectory() && !existsSync(join(path, 'index.html')))) missing.add(`${file} -> ${url}`);
    }
  }
  assert.deepEqual([...missing], []);
});

test('fragment links point at an element on the target page', () => {
  for (const { file, html } of content) {
    for (const [, path, id] of html.matchAll(/href="(\/[^"#]*)?#([^"]+)"/g)) {
      const target = path ? page(path) : html;
      assert.ok(target.includes(`id="${id}"`), `${file} -> ${path ?? ''}#${id}`);
    }
  }
});

test('addresses of the previous site still lead somewhere', () => {
  for (const old of ['career', 'projects/kbari-auto', 'projects/startingpack']) assert.match(page(old), /http-equiv="refresh"/);
});

test('the current job is Project Manager at SABIL', () => {
  assert.match(text(page('')), /Project Manager at SABIL/);
  assert.match(text(page('cv')), /Project Manager[\s\S]*SABIL Company[\s\S]*Nov 2026 – Present/);
  assert.match(text(page('ar')), /فيصل/);
});

test('claims that the CV does not support stay out', () => {
  const banned = /99[.,]9|sub-\d+\s?ms|P99|millions of|zero transaction loss|100\/100/i;
  for (const { file, html } of content) assert.doesNotMatch(text(html), banned, file);
});

test('no link to a private repository or a dead site', () => {
  const banned = /github\.com\/faycalrafa\/(StartingPack|for-instaclean|InvestMarket)|piassa\.shop/i;
  for (const { file, html } of content) assert.doesNotMatch(html, banned, file);
});

test('every image has alt text and a size', () => {
  for (const { file, html } of content) {
    for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
      assert.match(tag, / alt(=|\s|>)/, `${file}: ${tag}`);
      assert.match(tag, / width="?\d/, `${file}: ${tag}`);
    }
  }
});

test('each page has one h1, a title and a description', () => {
  for (const { file, html } of content) {
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, file);
    assert.match(html, /<title>[^<]{4,}<\/title>/, file);
    assert.match(html, /<meta name="description" content="[^"]{10,}/, file);
  }
});

test('lists have the same length in every language', () => {
  const count = (path) => page(path).match(/<li[ >]|<dt[ >]|<h3[ >]/g)?.length;
  for (const path of ['', 'cv', 'projects/ghostdesk', 'projects/bookreader', 'projects/sabil']) {
    for (const lang of ['fr', 'ar']) assert.equal(count(join(lang, path)), count(path), `${lang}/${path}`);
  }
});

test('the CV PDFs are there', () => {
  for (const name of ['', '_FR', '_AR']) {
    const pdf = readFileSync(join(DIST, `Faycal_Rafa_CV_2026${name}.pdf`));
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  }
});

const source = JSON.parse(readFileSync('tests/fixtures/cv-source.json', 'utf8'));
const plain = (html) => text(html.replace(/<!--.*?-->/g, '')).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('the English CV is the text Faycal wrote', () => {
  const body = plain(page('cv'));
  const list = [source.summary, ...source.skills.map(([name]) => name), ...source.roles, ...source.dates, ...source.points];
  for (const line of list) assert.ok(body.includes(line), line);
});

test('skill ratings are equal in every language', () => {
  const levels = source.skills.map(([, level]) => level);
  for (const path of ['cv', 'fr/cv', 'ar/cv']) {
    const found = [...page(path).matchAll(/class="cv-dots" role="img" aria-label="(\d)/g)].map((m) => Number(m[1]));
    assert.deepEqual(found, levels, path);
  }
  assert.doesNotMatch(text(page('cv').match(/<main[\s\S]*<\/main>/)[0]), /GhostDesk/);
});

test('the footer has no project trivia', () => {
  const banned = /Rain borrowed|Pluie empruntée|المطر مستعار|github\.com\/faycalrafa\/faycalrafa\.github\.io/;
  for (const { file, html } of content) assert.doesNotMatch(html, banned, file);
});

test('WhatsApp is one tap away on every page', () => {
  for (const { file, html } of content) {
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    const link = [...header.matchAll(/<a [^>]*>/g)].map(([tag]) => tag).find((tag) => tag.includes('data-whatsapp'));
    assert.ok(link?.includes('wa.me/213540980238'), file);
  }
});

test('navigation leads to what I build', () => {
  for (const { file, html } of content) {
    const prefix = file.startsWith('ar/') ? '/ar' : file.startsWith('fr/') ? '/fr' : '';
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    assert.ok(header.includes(`href="${prefix}/#build"`), file);
    assert.match(header, /<dialog[^>]* id="site-menu"/, file);
    for (const [nav] of header.matchAll(/<nav[\s\S]*?<\/nav>/g)) assert.doesNotMatch(nav, /href="[^"]*\/projects\/ghostdesk\/"/, file);
  }
});

test('the home page opens with the photo', () => {
  for (const [path, name] of [['', 'Faycal Rafa'], ['fr', 'Faycal Rafa'], ['ar', 'فيصل رافة']]) {
    const main = page(path).split('<main')[1];
    const img = main.match(/<img [^>]*>/);
    assert.match(img[0], /src="\/img\/faycal\.webp"/, path);
    assert.match(img[0], /class="[^"]*\bteardrop\b/, path);
    assert.ok(img[0].includes(`alt="${name}"`), path);
    assert.ok(img.index < main.indexOf('<h1'), path);
  }
});

test('GhostDesk shows the panel and the terminal', () => {
  for (const lang of ['', 'fr', 'ar']) {
    const html = page(join(lang, 'projects/ghostdesk'));
    for (const img of ['panel', 'terminal']) assert.ok(html.includes(`/img/ghostdesk/${img}.webp`), `${lang}: ${img}`);
  }
});
