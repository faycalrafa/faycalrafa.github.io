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
