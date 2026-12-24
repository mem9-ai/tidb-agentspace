import assert from 'node:assert/strict';
import test from 'node:test';
import { parse, parseFragment, serialize } from 'parse5';

test('HTML preview and discovery parsers handle consecutive low surrogates', () => {
  const html = '<p>before\uDC00\uDC00after</p>';
  assert.ok(serialize(parse(html)).includes(html));
  assert.equal(serialize(parseFragment(html)), html);
});
