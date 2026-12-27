import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { luminance, parseHex } from '../src/color.ts';
import { families, hexOf, isColorName, nearest, shades } from '../src/palette.ts';
import { THEMES } from '../src/themes.ts';

describe('the table', () => {
  it('has 25 families of 12 shades, each darker than the one before', () => {
    assert.equal(families().length, 25);
    for (const family of families()) {
      const bright = shades(family).map((name) => luminance(parseHex(hexOf(name) ?? '')));
      assert.equal(bright.length, 12, family);
      assert.deepEqual(bright, bright.toSorted((a, b) => b - a), family);
    }
  });

  it('answers null for a name it does not have', () => {
    assert.equal(hexOf('blue-13'), null);
    assert.equal(hexOf('toString'), null);
    assert.equal(isColorName('blue-8'), true);
  });
});

it('shades of a family that is not there are none', () => {
  assert.deepEqual(shades('nosuch'), []);
});

it('nearest finds a color of the palette itself, and the closest one to another', () => {
  for (const name of ['rose-1', 'blue-8', 'olive-12']) assert.equal(nearest(parseHex(hexOf(name) ?? '')), name);
  assert.match(nearest([0, 0, 0]), /-12$/);
});

it('every theme is made of colors of the palette', () => {
  for (const theme of Object.values(THEMES)) for (const name of Object.values(theme)) assert.ok(isColorName(name), name);
});
