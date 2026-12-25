import assert from 'node:assert/strict';
import test from 'node:test';
import { load } from './load.mjs';

const { around, firstFree, overlaps } = await load('/src/components/ghost/space.ts');
const button = { left: 100, top: 100, right: 200, bottom: 140 };

test('touching edges do not count as overlap', () => {
  assert.equal(overlaps(button, { left: 200, top: 100, right: 240, bottom: 140 }), false);
  assert.equal(overlaps(button, { left: 199, top: 100, right: 240, bottom: 140 }), true);
});

test('a spot on a button is skipped for the next one', () => {
  assert.deepEqual(firstFree([{ x: 150, y: 120 }, { x: 300, y: 120 }], [button], 28), { x: 300, y: 120 });
});

test('there is no spot when all are blocked', () => {
  assert.equal(firstFree([{ x: 150, y: 120 }, { x: 210, y: 120 }], [button], 28), null);
});

test('a box around a spot uses half sizes', () => {
  assert.deepEqual(around({ x: 50, y: 60 }, 10, 20), { left: 40, top: 40, right: 60, bottom: 80 });
  assert.deepEqual(around({ x: 50, y: 60 }, 10), { left: 40, top: 50, right: 60, bottom: 70 });
});
