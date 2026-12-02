import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { exhibitZones, spaceExhibits } from '../src/data/spaceExhibits.ts';

test('exhibit links resolve to distinct stations inside the room, with text in both languages', () => {
  const ids = new Set();
  const codes = new Set();
  for (const work of spaceExhibits) {
    assert.ok(Number.isInteger(work.id) && work.id > 0 && !ids.has(work.id));
    ids.add(work.id);
    assert.ok(!codes.has(work.code.toLowerCase()));
    codes.add(work.code.toLowerCase());
    assert.ok(exhibitZones[work.zone]);
    for (const lang of ['zh', 'en']) {
      assert.ok(work[lang].title.trim() && work[lang].description.trim() && work[lang].figureCaption.trim());
    }
    const [x, y, z] = work.position;
    assert.ok(Math.abs(x) < 3.5 && Math.abs(z) < 5.275 && y > 0 && y < 2.92);
    assert.ok(Number.isFinite(work.facing));
  }
});

test('the public exhibit media directory contains only the linked, metadata-free poster assets', async () => {
  const base = new URL('../public/images/space-3d/', import.meta.url);
  const expected = [];
  for (const work of spaceExhibits) {
    const stem = work.code.toLowerCase();
    assert.match(stem, /^[a-z0-9-]+$/);
    for (const [path, suffix] of [[work.poster, ''], [work.thumbnail, '-thumb'], [work.figure, '-figure']]) {
      const name = stem + suffix + '.webp';
      assert.equal(path, '/images/space-3d/' + name);
      expected.push(name);
      const file = await readFile(new URL(name, base));
      assert.equal(file.toString('ascii', 0, 4), 'RIFF');
      assert.equal(file.toString('ascii', 8, 12), 'WEBP');
      assert.equal(file.readUInt32LE(4) + 8, file.length);
      let hasImage = false;
      for (let at = 12; at < file.length;) {
        const fourcc = file.toString('ascii', at, at + 4);
        assert.ok(!['EXIF', 'XMP '].includes(fourcc), name + ' includes identifying metadata');
        if (fourcc === 'VP8 ' || fourcc === 'VP8L') hasImage = true;
        const length = file.readUInt32LE(at + 4);
        at += 8 + length + (length % 2);
        assert.ok(at <= file.length);
      }
      assert.ok(hasImage);
    }
  }
  assert.deepEqual((await readdir(base)).sort(), expected.sort());
});
