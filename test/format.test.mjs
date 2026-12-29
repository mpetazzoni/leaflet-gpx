import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('', { url: 'https://example.test/' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
const { GPX } = await import('../gpx.js');
after(() => dom.window.close());

test('get_duration_string formats and rounds milliseconds', () => {
  const gpx = new GPX();
  assert.equal(gpx.get_duration_string(1000), "00'01\"");
  assert.equal(gpx.get_duration_string(1050), "00'01.050");
  assert.equal(gpx.get_duration_string(1005), "00'01.005");
  assert.equal(gpx.get_duration_string(1049.5), "00'01.050");
  assert.equal(gpx.get_duration_string(999.5), "00'01\"");
  assert.equal(gpx.get_duration_string(59 * 60000 + 32431), "59'32.431");
  assert.equal(gpx.get_duration_string(3 * 3600000 + 7 * 60000 + 48000), "3:07'48\"");
  assert.equal(gpx.get_duration_string(86400000 + 2 * 3600000 + 3 * 60000 + 4500), "1d 2:03'04.500");
  assert.equal(gpx.get_duration_string(-1050), "-00'01.050");
});

test('hidems drops milliseconds and get_duration_string_iso uses colons', () => {
  const gpx = new GPX();
  assert.equal(gpx.get_duration_string(1050, true), "00'01\"");
  assert.equal(gpx.get_duration_string(999.5, true), "00'01\"");
  assert.equal(gpx.get_duration_string(3599999.5, true), "1:00'00\"");
  assert.equal(gpx.get_duration_string_iso(3 * 3600000 + 7 * 60000 + 48000), '3:07:48');
  assert.equal(gpx.get_duration_string_iso(59 * 60000 + 32431), '59:32.431');
});
