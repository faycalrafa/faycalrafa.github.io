import assert from 'node:assert/strict';
import test from 'node:test';
import { load } from './load.mjs';

const { GhostBrain } = await load('/src/components/ghost/brain.ts');

/** A 375 by 812 phone whose page has these links. */
function phone(links) {
  const asElement = (box) => ({ closest: () => null, getBoundingClientRect: () => ({ ...box, width: box.right - box.left }) });
  Object.assign(globalThis, {
    innerWidth: 375, innerHeight: 812,
    document: { documentElement: { dir: 'ltr' }, querySelectorAll: (s) => (s.startsWith('a,') ? links.map(asElement) : []) },
  });
  const ghost = { style: {} };
  const brain = new GhostBrain({ ghost, mark: { dataset: {} }, bubble: () => null }, {}, false);
  const update = () => { brain.look(); brain.settle(); Object.assign(brain, brain.goal()); brain.settle(); };
  return { brain, ghost, update };
}

test('with room on the screen the ghost rests clear of links and can be tapped', () => {
  const { brain, ghost, update } = phone([{ left: 20, right: 355, top: 640, bottom: 760 }]);
  update();
  assert.ok(brain.y < 612 || brain.y > 788, `y is ${brain.y}`);
  assert.equal(ghost.style.pointerEvents, '');
});

test('when links fill the screen it hides behind the edge and lets taps through', () => {
  const { brain, ghost, update } = phone([{ left: 20, right: 355, top: 0, bottom: 812 }]);
  update();
  assert.equal(brain.x, 373);
  assert.equal(ghost.style.pointerEvents, 'none');
});

test('it comes back out when the links are gone', () => {
  const links = [{ left: 20, right: 355, top: 0, bottom: 812 }];
  const { brain, ghost, update } = phone(links);
  update();
  links.length = 0;
  update();
  assert.ok(brain.x < 350);
  assert.equal(ghost.style.pointerEvents, '');
});
