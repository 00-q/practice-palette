import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ColorError, contrast, distance, luminance, parseHex } from '../src/color.ts';

describe('parseHex', () => {
  it('reads the three parts, in any case', () => {
    assert.deepEqual(parseHex('#1f6feb'), [31, 111, 235]);
    assert.deepEqual(parseHex('#FFFFFF'), [255, 255, 255]);
  });

  it('refuses what is no color', () => {
    for (const text of ['', '1f6feb', '#1f6fe', '#1f6febff', '#gggggg']) {
      assert.throws(() => parseHex(text), ColorError, text);
    }
  });
});

it('luminance goes from 0 for black to 1 for white', () => {
  assert.equal(luminance([0, 0, 0]), 0);
  assert.equal(luminance([255, 255, 255]), 1);
  assert.ok(luminance([0, 255, 0]) > luminance([255, 0, 0]));
});

it('distance is 0 for the same color and counts green most', () => {
  assert.equal(distance([1, 2, 3], [1, 2, 3]), 0);
  assert.ok(distance([0, 0, 0], [0, 10, 0]) > distance([0, 0, 0], [0, 0, 10]));
});

it('contrast follows WCAG in either order', () => {
  const black = parseHex('#000000');
  const white = parseHex('#ffffff');
  const gray = parseHex('#767676');

  assert.equal(contrast(black, white), 21);
  assert.equal(contrast(white, black), 21);
  assert.equal(contrast(white, white), 1);
  assert.equal(Number(contrast(gray, white).toFixed(2)), 4.54);
});
