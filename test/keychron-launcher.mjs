// Node 20+. Offline, with no dependency on a personal export or a connected keyboard.
// Optional: node test/keychron-launcher.mjs --verify <exported-keymap> <exported-macros>
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const digest = (algorithm, text) => createHash(algorithm).update(text).digest('hex');
const md5 = text => digest('md5', text);
const id = 0x34340250;
const map = json('src/keychron-launcher/k5-pro-superwork-keymap.json');
const macros = json('src/keychron-launcher/k5-pro-line-selection.json');
const matrix = json('src/keychron-k5-pro-ansi-rgb.layout.json').layers[2];
const indices = matrix.flatMap((name, i) => name === 'KC_NO' ? [] : [i]);
assert.equal(indices.length, 108);

function validMap(file) {
  return file.id === id && file.MD5 === md5(JSON.stringify(file.keymap));
}
function validMacros(file) {
  return file.md5 === md5(JSON.stringify(file.macro) + id);
}
assert.deepEqual(Object.keys(map), ['id', 'keymap', 'version', 'MD5']);
assert.equal(map.version, '1.0.0');
assert(validMap(map));
assert.equal(map.keymap.length, 4);
for (const layer of map.keymap) {
  assert.equal(layer.length, 126);
  layer.forEach(({ col, row, val }, i) => {
    assert.deepEqual(layer[i], { col: i % 21, row: Math.floor(i / 21), val });
    assert(Number.isInteger(val) && val >= 0 && val <= 0xffff);
    assert.equal(val === 0, matrix[i] === 'KC_NO');
  });
}

// Reversing exactly the approved changes must recover the entire input matrix.
// The hash covers the keymap array only. It includes no macro recordings or names.
const original = structuredClone(map.keymap);
const changes = [
  [2, 'PSCR', 0x7701, 0x46], [2, 'SLCK', 0x7702, 0x47], [2, 'PAUS', 0x7703, 0x48],
  [3, 'TAB', 1, 0x65], [3, 'BSLS', 1, 0x35], [3, 'SLSH', 0x65, 0x31],
  [3, 'N', 0x2e, 0x032b], [3, 'M', 0x2d, 0x012b],
  [3, 'LCTL', 1, 0x39], [3, 'RCTL', 0x39, 0x47],
];
for (const [layer, key, before, after] of changes) {
  const cell = original[layer][matrix.indexOf('KC_' + key)];
  assert.equal(cell.val, after, key);
  cell.val = before;
}
assert.equal(digest('sha256', JSON.stringify(original)),
  '7205db8afa76cd277c94ced053d5a15829596fde2f77c3d6d9e950068801eede');
assert.deepEqual(map.keymap.slice(0, 2), json(
  'assets/keychron_k5_pro_qmk_via_(20250112_keychron-Launcher_firmware+layout_updated)/Keymap-K5 Pro ANSI RGB-12-22-10.json'
).keymap.slice(0, 2));
const macroRefs = map.keymap.flatMap((layer, l) => layer.flatMap(({ val }, i) =>
  val >= 0x7700 && val <= 0x777f ? [[l, matrix[i], val]] : []));
assert.deepEqual(macroRefs, [[2, 'KC_INS', 0x7700], [3, 'KC_G', 0x7700]]);

const line = [
  [2, 'Home', 'KC_HOME'], [4, '1'], [3, 'Home', 'KC_HOME'], [4, '1'],
  [2, 'lshift', 'KC_LSFT'], [4, '1'], [2, 'End', 'KC_END'], [4, '1'],
  [3, 'End', 'KC_END'], [4, '1'], [3, 'lshift', 'KC_LSFT'],
];
const slots = [line, ...Array.from({ length: 15 }, () => [])];
assert(validMacros(macros));
assert(same(macros, { md5: macros.md5, macro: slots, name: Array(16).fill('') }), 'Only the approved M0 is allowed');
console.log('OK  Launcher ID, both checksums, 504 cells, 10 changes, Mac 0/1, M0 only');

// Translate Kanata actions to their K5 equivalents for a position check.
// @sins is equivalent to M0 for bare Insert only. No timing or modifier-fork equivalence.
const config = read('src/kanata.kbd');
const keys = name => config.split('(' + name)[1].split(')')[0].trim().split(/\s+/);
const physical = keys('defsrc');
const base = keys('deflayer base');
const fn = keys('deflayer spacefnlayer');
const codes = {
  '@sall': 0x104, '@copy': 0x149, '@pste': 0x249, '@sins': 0x7700, '@line': 0x7700,
  '@lpar': 0x7c1a, '@rpar': 0x7c1b, '@spfn': 0x432c, '@alsh': 0x22e6, '@rclt': 0x21e4,
  '@tmgr': 0x329, '@sasq': 0x54c, '@pvap': 0x629, '@nxap': 0x429,
  '@undo': 0x11d, '@xcut': 0x11b, '@ntab': 0x32b, '@mtab': 0x12b, '@clft': 0x150, '@crgt': 0x14f,
  '@mvup': 0xcd, '@mvdn': 0xce, '@mvlt': 0xcf, '@mvrt': 0xd0, '@whup': 0xd9, '@whdn': 0xda,
  mlft: 0xd1, mrgt: 0xd2, mmid: 0xd3, mbck: 0xd4, mfwd: 0xd5, break: 0x48, menu: 0x65,
};
function range(start, names) {
  names.forEach((key, i) => { codes[key] = start + i; });
}
range(4, [...'abcdefghijklmnopqrstuvwxyz1234567890']);
range(0x28, ['ret', 'esc', 'bspc', 'tab', 'spc', '-', '=', '[', ']', '\\', 'nuhs', ';', "'", '`', ',', '.', '/', 'caps']);
range(0x3a, Array.from({ length: 12 }, (_, i) => 'f' + (i + 1)));
range(0x46, 'prtsc slck pause ins home pgup del end pgdn rght left down up nlck kp/ kp* kp- kp+ kprt'.split(' '));
range(0x59, [...'1234567890.'].map(c => 'kp' + c));
range(0xe0, 'lctl lsft lalt lmet rctl rsft ralt rmet'.split(' '));

const device = [
  [0xbe, 'Screen−'], [0xbd, 'Screen+'], [0xb3, 'ThisPC'], [0xb2, 'Calc'],
  [0x7828, 'RGB−'], [0x7827, 'RGB+'], [0xac, 'PrevTrack'], [0xae, 'PlayPause'],
  [0xab, 'NextTrack'], [0xa8, 'Mute'], [0xaa, 'Vol−'], [0xa9, 'Vol+'],
  [0x700b, 'WinLock'], [0x7820, 'RGBOn/Off'], [0x7821, 'RGBNext'],
  [0x7e0b, 'BT1'], [0x7e0c, 'BT2'], [0x7e0d, 'BT3'], [0x7e0e, 'Battery'],
];
function diagram(name) {
  return [...read('assets/' + name + '.svg').matchAll(/<g id="key-([^"]+)"([^>]*)>([\s\S]*?)<\/g>/g)]
    .map(([, key, attrs, body]) => ({
      key, role: attrs.match(/class="([^"]+)"/)?.[1],
      label: body.replace(/<title>.*?<\/title>|<[^>]*>|\s/g, ''),
      cell: ['row', 'col', 'code'].map(field => Number(attrs.match(new RegExp('data-' + field + '="(\\d+)"'))?.[1])),
    }));
}
for (const [l, name] of [[2, 'base'], [3, 'spacefn']]) {
  const source = diagram('superwork-' + name);
  const target = diagram('k5-pro-launcher-' + name);
  for (const items of [source, target, physical, base, fn]) assert.equal(items.length, 108);
  let matched = 0;
  indices.forEach((i, j) => {
    const { row, col, val } = map.keymap[l][i];
    const key = physical[j];
    const resolved = val === 1 ? map.keymap[2][i].val : val;
    const action = l === 3 && fn[j] !== '_' ? fn[j] : base[j];
    const hardware = l === 3 && j > 0 && j <= device.length;
    const expected = hardware ? device[j - 1][0] : key === 'menu' ? 0x5223 : codes[action];
    assert.equal(resolved, expected, name + ' ' + key);
    if (resolved === codes[action]) matched++;
    if (l === 3) assert.equal(val === 1, !hardware && fn[j] === '_', key);
    const changedFn = l === 2 && key === 'menu';
    assert.deepEqual(target[j], {
      key: key === 'menu' ? 'fn' : source[j].key,
      role: hardware ? 'device' : changedFn ? 'remapped' : source[j].role,
      label: hardware ? device[j - 1][1] : changedFn ? 'Fn' : source[j].label,
      cell: [row, col, val],
    }, name + ' diagram ' + key);
  });
  assert.equal(matched, l === 2 ? 107 : 88);
  console.log('OK  ' + name + ' diagram 108/108, Kanata action positions ' + matched + '/108');
}

// Re-exports can use numeric delays and localized display names. Compare the
// device events after checking the original export checksums. Never echo input.
function matchesReadback(k, m) {
  if (!validMap(k) || !validMacros(m) || !same(k.keymap, map.keymap)) return false;
  if (!Array.isArray(m.macro) || m.macro.length !== 16) return false;
  return m.macro.every((slot, i) => Array.isArray(slot) && slot.length === slots[i].length &&
    slot.every((event, j) => {
      const [op, , key] = slots[i][j];
      if (!Array.isArray(event) || event[0] !== op) return false;
      if (op === 4) return event.length === 2 && (event[1] === 1 || event[1] === '1');
      return event.length === 3 && event[2] === key;
    }));
}
assert(matchesReadback(map, macros));
assert(!matchesReadback({ ...map, id: id + 1 }, macros));
assert(!matchesReadback({ ...map, MD5: '' }, macros));
assert(!matchesReadback(map, { ...macros, md5: '' }));
const altered = structuredClone(map);
altered.keymap[3][91].val = 0x2e;
altered.MD5 = md5(JSON.stringify(altered.keymap));
assert(!matchesReadback(altered, macros));
const extra = structuredClone(macros);
extra.macro[0][1][1] = 1;
extra.md5 = md5(JSON.stringify(extra.macro) + id);
assert(matchesReadback(map, extra));
extra.macro[1] = line;
extra.md5 = md5(JSON.stringify(extra.macro) + id);
assert(!matchesReadback(map, extra));
console.log('OK  Readback checks reject wrong IDs, bad checksums, key changes and extra macros');

const args = process.argv.slice(2);
if (args.length) {
  if (args.length !== 3 || args[0] !== '--verify') {
    console.error('Usage: node test/keychron-launcher.mjs --verify <keymap.json> <macros.json>');
    process.exitCode = 2;
  } else {
    let passed = false;
    try {
      const fromFile = path => JSON.parse(readFileSync(path, 'utf8'));
      passed = matchesReadback(fromFile(args[1]), fromFile(args[2]));
    } catch {
      // File paths, parser messages and values may contain private data.
    }
    if (passed) console.log('PASS  Exported keymap and all 16 macro event lists match');
    else {
      console.error('FAIL  Check files, device, checksums, keymap, M0 and empty slots M1-M15');
      process.exitCode = 1;
    }
  }
}
