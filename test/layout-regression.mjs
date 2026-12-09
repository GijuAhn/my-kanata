// Run with Node.js 20+; the two pinned simulator files are fetched once per run.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const revision = '87de4d9bef978110968686d16291cf289c3cd25b';
const root = 'https://raw.githubusercontent.com/jtroo/jtroo.github.io/' + revision + '/';
async function download(name, hash) {
  const response = await fetch(root + name);
  assert.ok(response.ok, name + ' HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, name);
  return bytes;
}

const [glue, wasm, config, viaFile, ...diagrams] = await Promise.all([
  download('kanata_wasm.js', 'dc5ff5e02753ac559cdfb1743076c66cff3894ed5d4760979716991c216d6e1e'),
  download('kanata_wasm_bg.wasm', '5045df95a7f3a539725c3b09400de7f8dc0958b8d262984d71f91721a79182ec'),
  readFile(new URL('../src/kanata.kbd', import.meta.url), 'utf8'),
  readFile(new URL('../src/keychron-k5-pro-ansi-rgb.layout.json', import.meta.url), 'utf8'),
  readFile(new URL('../assets/superwork-base.svg', import.meta.url), 'utf8'),
  readFile(new URL('../assets/superwork-spacefn.svg', import.meta.url), 'utf8'),
]);
const engine = await import('data:text/javascript;base64,' + glue.toString('base64'));
await engine.default({ module_or_path: wasm });
engine.init();
assert.equal(engine.check_config(config), 'Config is good!');
assert.match(config, /^\s+tap-repress-timeout\s+0\s*$/m);
assert.match(config, /^\s+hold-timeout\s+150\s*$/m);

const keys = config.match(/\(defsrc\s+([^)]*)\)/)[1].trim().split(/\s+/);
const extraKeyIds = { f13: 'extra-circle', f14: 'extra-triangle', f15: 'extra-square', f16: 'extra-cross' };
const keyIds = keys.map(key => 'key-' + (extraKeyIds[key] ?? key.replace(/[^a-z0-9]/g, char => '-' + char.codePointAt(0).toString(16))));
for (const diagram of diagrams) {
  const ids = [...diagram.matchAll(/<g id="(key-[^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids, keyIds);
}
const neutral = '(defsrc ' + keys.join(' ') + ')\n(deflayer neutral ' + keys.join(' ') + ')';
const tap = (key) => 'd:' + key + ' t:24 u:' + key + ' t:5';
const trace = (cfg, inputs) => engine.simulate(cfg, 't:250 ' + inputs + ' t:220');
const fn = 'd:spc t:200 ';
const withoutTime = (output) => output.split('\n').filter(line => line && !line.startsWith('t:'));
const events = (inputs) => withoutTime(trace(config, inputs));
const keyPresses = (output) => [...output.matchAll(/^out:↓\(press\)\s+(.+)$/gm)].map(match => match[1]);
const codeFor = (key) => keyPresses(trace(neutral, tap(key)))[0];
function firstCtrlTime(output) {
  const leading = output.split('out:↓(press)   LCtrl')[0];
  return [...leading.matchAll(/^t:(\d+)ms$/gm)].reduce((ms, match) => ms + Number(match[1]), 0);
}
function native(inputs) {
  const actual = trace(config, inputs);
  const expected = trace(neutral, inputs);
  assert.deepEqual(withoutTime(actual), withoutTime(expected), inputs);
  if (expected.includes('out:↓(press)   LCtrl')) {
    assert.ok(Math.abs(firstCtrlTime(actual) - firstCtrlTime(expected)) <= 1, inputs);
  }
}
function sameKeys(inputs, expected) {
  assert.deepEqual(events(inputs), withoutTime(trace(neutral, expected)), inputs);
}

// Compare event order and Ctrl-down timing. Idle chord processing can add a tick.
for (const key of 'abcdefghijklmnopqrstuvwxyz') {
  for (const wait of [0, 8, 180, 1500]) {
    native('d:lctl t:' + wait + ' ' + tap(key) + ' u:lctl');
  }
}
native('d:lctl t:1200 u:lctl');
native('d:lctl t:15 ' + tap('k') + ' ' + tap('c') + ' u:lctl');
for (const mod of ['lalt', 'lmet']) {
  native('d:lctl t:12 d:' + mod + ' t:20 ' + tap('k') + ' u:' + mod + ' t:20 u:lctl');
  native('d:' + mod + ' t:12 d:lctl t:20 ' + tap('k') + ' u:lctl t:20 u:' + mod);
}
for (const key of ['mlft', 'mrgt', 'mwu', 'mwd', 'tab']) {
  native('d:lctl t:4 ' + tap(key) + ' u:lctl');
}
native('d:tab t:1000 ' + tap('k') + ' u:tab');
native('d:lalt t:15 ' + tap('tab') + ' u:lalt');
for (const shift of ['lsft', 'rsft']) {
  const ctrlFirst = 'd:lctl t:20 d:' + shift + ' t:170 ' + tap('k') + ' u:' + shift + ' u:lctl';
  const shiftFirst = 'd:' + shift + ' t:170 d:lctl t:20 ' + tap('k') + ' u:lctl u:' + shift;
  sameKeys(ctrlFirst, ctrlFirst);
  sameKeys(shiftFirst, shiftFirst);
}
const quickSpaceTab = 'd:spc t:25 d:tab t:20 u:tab t:12 u:spc';
sameKeys(quickSpaceTab, quickSpaceTab);
const quickSpaceQuote = "d:spc t:25 d:' t:20 u:' t:12 u:spc";
sameKeys(quickSpaceQuote, quickSpaceQuote);
sameKeys(fn + tap('tab') + ' u:spc', tap('menu'));
sameKeys('d:lctl t:20 ' + tap("'") + ' u:lctl', 'd:lctl t:20 ' + tap("'") + ' u:lctl');
native("d:' t:500 " + tap('k') + " u:'");

assert.deepEqual([...config.matchAll(/^\(deflayer\s+(\w+)/gm)].map(match => match[1]), ['base', 'spacefnlayer']);
assert.ok(!config.includes('(deflayermap') && !keys.includes('f17'));
for (const key of ['up', 'left', 'down', 'rght', 'end', 'pgdn']) {
  native(tap(key));
  sameKeys(fn + tap(key) + ' u:spc', tap(key));
}
const mouseMoves = { kp8: 'Up', kp4: 'Left', kp5: 'Down', kp6: 'Right' };
const mouseWheels = { kp7: 'Up', kp9: 'Down' };
const mouseButtons = { kp0: 'Left', 'kp+': 'Right', kp2: 'Mid', kp1: 'Backward', kp3: 'Forward' };
for (const [key, direction] of Object.entries(mouseMoves)) {
  const inputs = fn + tap(key) + ' u:spc';
  const out = events(inputs);
  assert.ok(out.length > 0 && out.every(s => s.startsWith('out🖰:move ' + direction + ',')), inputs);
}
for (const [key, direction] of Object.entries(mouseWheels)) {
  const inputs = fn + 'd:' + key + ' t:120 u:' + key + ' u:spc';
  const out = events(inputs);
  assert.ok(out.length >= 2 && out.every(s => s === 'scroll:' + direction + ',120'), inputs);
}
for (const [key, button] of Object.entries(mouseButtons)) {
  const inputs = fn + tap(key) + ' u:spc';
  assert.deepEqual(events(inputs), ['out🖰:↓(press)   ' + button, 'out🖰:↑(release) ' + button]);
  const earlyExit = fn + 'd:' + key + ' t:10 u:spc t:10 u:' + key + ' t:10 ' + tap('k');
  assert.deepEqual(events(earlyExit), [...events(inputs), ...events(tap('k'))]);
}
const drag = events(fn + 'd:kp0 t:15 ' + tap('kp6') + ' u:kp0 t:10 u:spc');
assert.equal(drag[0], 'out🖰:↓(press)   Left');
assert.equal(drag.at(-1), 'out🖰:↑(release) Left');
assert.ok(drag.length > 2 && drag.slice(1, -1).every(s => s.startsWith('out🖰:move Right,')));
const focus = events(fn + tap('kp6') + ' ' + tap('kp0') + ' u:spc t:5 ' + tap('k'));
assert.deepEqual(focus.filter(s => s.startsWith('out:')), events(tap('k')));
assert.ok(focus.indexOf('out🖰:↓(press)   Left') > 0);
sameKeys(fn + "d:' t:10 " + tap('k') + " u:' u:spc", "d:' t:10 " + tap('down') + " u:'");

for (const [key, out] of Object.entries({
  i: 'up', j: 'left', k: 'down', l: 'rght', u: 'pgup', o: 'pgdn', h: 'home', ';': 'end',
  b: 'pause', '`': '`', "'": "'", '/': '\\', '\\': '`', p: 'prtsc', t: 'tab',
  prtsc: 'prtsc', pause: 'pause',
})) {
  sameKeys(fn + tap(key) + ' u:spc', tap(out));
}
for (const shift of ['lsft', 'rsft']) {
  const hold = 'd:' + shift + ' t:185 ';
  sameKeys(fn + hold + tap('\\') + ' u:' + shift + ' u:spc', hold + tap('`') + ' u:' + shift);
  sameKeys(fn + hold + tap('/') + ' u:' + shift + ' u:spc', hold + tap('\\') + ' u:' + shift);
  sameKeys(fn + hold + tap("'") + ' u:' + shift + ' u:spc', hold + tap("'") + ' u:' + shift);
}
sameKeys(tap('/'), tap('/'));
sameKeys(tap('\\'), tap('\\'));
sameKeys('d:lalt t:12 ' + fn + tap('p') + ' u:spc u:lalt',
  'd:lalt t:12 ' + tap('prtsc') + ' u:lalt');
sameKeys(fn + 'd:caps t:8 ' + tap('b') + ' u:caps u:spc', 'd:lctl t:8 ' + tap('pause') + ' u:lctl');
const spaceFnActions = config.match(/\(deflayer spacefnlayer\s+([^)]*)\)/)[1].trim().split(/\s+/);
assert.equal(spaceFnActions[keys.indexOf('b')], 'break');
assert.equal(spaceFnActions[keys.indexOf('p')], 'prtsc');
assert.equal(spaceFnActions[keys.indexOf('\\')], '`');
assert.equal(spaceFnActions[keys.indexOf('lctl')], 'caps');
assert.equal(spaceFnActions[keys.indexOf('rctl')], 'slck');
assert.equal(spaceFnActions[keys.indexOf('caps')], '_');
assert.doesNotMatch(config, /^\(defoverrides\b/m);
assert.equal(spaceFnActions[keys.indexOf('del')], '@sasq');
sameKeys(fn + tap('del') + ' u:spc',
  'd:lctl t:5 d:lalt t:5 d:del t:24 u:lctl t:5 u:lalt t:5 u:del');

const chord = (first, second, gap) => 'd:' + first + ' t:' + gap + ' d:' + second +
  ' t:22 u:' + first + ' t:8 u:' + second;
const media = ['VolDown', 'VolUp', 'Mute'];
for (const [first, second, result] of [['m', ',', 'VolDown'], ['m', '.', 'VolUp'], [',', '.', 'Mute']]) {
  const overlap = chord(first, second, 8);
  assert.deepEqual(keyPresses(trace(config, overlap)), [result]);
  assert.deepEqual(keyPresses(trace(config, chord(second, first, 8))), [result]);
  sameKeys(chord(first, second, 30), chord(first, second, 30));
  const typedRecently = tap('a') + ' t:20 ' + overlap;
  sameKeys(typedRecently, typedRecently);
  const inSpaceFn = keyPresses(trace(config, fn + overlap + ' u:spc'));
  assert.ok(inSpaceFn.length && inSpaceFn.every(key => !media.includes(key)));
}
sameKeys(fn + 'd:caps t:8 ' + tap('k') + ' u:caps u:spc', 'd:lctl t:8 ' + tap('down') + ' u:lctl');
for (const [key, out] of [['ralt', 'ralt'], ['rctl', 'rctl'], ['caps', 'lctl'], ['nlck', '=']]) {
  sameKeys(tap(key), tap(out));
}

const keypad = keys.filter(key => key.startsWith('kp') || key === 'nlck');
const extensions = Object.keys(extraKeyIds);
const tkl = keys.filter(key => !keypad.includes(key) && !extensions.includes(key));
const tklOnly = [
  'esc', ...Array.from({ length: 12 }, (_, i) => 'f' + (i + 1)), 'prtsc', 'slck', 'pause',
  'ins', 'home', 'pgup', 'del', 'end', 'pgdn', 'up', 'left', 'down', 'rght',
];
const ansi60 = tkl.filter(key => !tklOnly.includes(key));
assert.deepEqual([keypad.length, tkl.length, ansi60.length], [17, 87, 61]);
assert.equal(ansi60[0], '`');
assert.deepEqual(ansi60.slice(-8), ['lctl', 'lmet', 'lalt', 'spc', 'ralt', 'rmet', 'menu', 'rctl']);
const keyNames = Object.fromEntries(tkl.map(key => [key, codeFor(key)]));
const oneKeyOutputs = new Map(tkl.map(key => {
  const sequences = [tap(key), 'd:' + key + ' t:210 u:' + key];
  if (key !== 'spc') sequences.push(fn + tap(key) + ' u:spc');
  return [key, sequences.map(seq => keyPresses(trace(config, seq))).filter(out => out.length === 1).flat()];
}));
function missingKeys(physical) {
  const accessible = new Set(physical.flatMap(key => oneKeyOutputs.get(key)));
  return tkl.filter(key => !accessible.has(keyNames[key]));
}
assert.deepEqual(missingKeys(tkl), []);
assert.deepEqual(missingKeys(ansi60), []);
const mouseKeys = new Set([...Object.keys(mouseMoves), ...Object.keys(mouseWheels), ...Object.keys(mouseButtons)]);
const isMouseEvent = event => /^(out🖰:|scroll:)/.test(event);
for (const key of keys) {
  for (const inputs of [tap(key), 'd:' + key + ' t:210 u:' + key]) {
    assert.equal(events(inputs).some(isMouseEvent), false, 'Base: ' + inputs);
    if (key !== 'spc') {
      assert.equal(events(fn + inputs + ' u:spc').some(isMouseEvent), mouseKeys.has(key), 'SpaceFn: ' + inputs);
    }
  }
}

const via = JSON.parse(viaFile);
assert.equal(via.vendorProductId, 0x34340250);
assert.equal(via.layers.length, 4);
assert.equal(via.macros.length, 16);
assert.equal(via.macros[0], '{KC_HOME}{+KC_LSFT}{KC_END}{-KC_LSFT}');
const [base, spaceFn, raw, reserved] = via.layers;
for (const layer of via.layers) {
  assert.equal(layer.length, 6 * 21);
  assert.deepEqual(layer.map(k => k === 'KC_NO'), raw.map(k => k === 'KC_NO'));
}
assert.equal(new Set(raw.filter(k => k !== 'KC_NO')).size, 108);
const cell = (layer, physical) => {
  const index = raw.indexOf(physical);
  assert.notEqual(index, -1, physical);
  return layer[index];
};
for (const [key, code] of Object.entries({
  KC_LCTL: 'KC_LCTL', KC_TAB: 'KC_TAB', KC_SPC: 'LT(1,KC_SPC)', KC_CAPS: 'KC_LCTL',
  KC_INS: 'MACRO(0)', KC_NLCK: 'KC_EQL', KC_LSFT: 'KC_LSPO', KC_RSFT: 'KC_RSPC',
  KC_RALT: 'MT(MOD_LSFT,KC_RALT)', KC_RCTL: 'MT(MOD_LCTL,KC_RCTL)',
})) {
  assert.equal(cell(base, key), code);
}
assert.equal(cell(spaceFn, 'KC_TAB'), 'KC_APP');
assert.equal(cell(spaceFn, 'KC_QUOT'), 'KC_TRNS');
assert.equal(cell(spaceFn, 'KC_DEL'), 'C(A(KC_DEL))');
assert.equal(cell(spaceFn, 'KC_CAPS'), 'KC_TRNS');
for (const key of ['KC_UP', 'KC_LEFT', 'KC_DOWN', 'KC_RGHT', 'KC_END', 'KC_PGDN']) {
  assert.equal(cell(spaceFn, key), 'KC_TRNS');
  assert.equal(cell(base, key), key);
}
const viaMouseKeys = {
  KC_P7: 'KC_MS_WH_UP', KC_P9: 'KC_MS_WH_DOWN',
  KC_P8: 'KC_MS_UP', KC_P4: 'KC_MS_LEFT', KC_P5: 'KC_MS_DOWN', KC_P6: 'KC_MS_RIGHT',
  KC_P0: 'KC_MS_BTN1', KC_PPLS: 'KC_MS_BTN2', KC_P2: 'KC_MS_BTN3', KC_P1: 'KC_MS_BTN4', KC_P3: 'KC_MS_BTN5',
};
for (const [index, layer] of via.layers.entries()) {
  const mouseCells = layer.flatMap((key, position) => key.startsWith('KC_MS_') ? [[raw[position], key]] : []);
  assert.deepEqual(Object.fromEntries(mouseCells), index === 1 ? viaMouseKeys : {}, 'VIA layer ' + index);
}
assert.ok(reserved.every(key => key === 'KC_TRNS' || key === 'KC_NO'));
for (const [key, out] of Object.entries({
  B: 'PAUS', SLSH: 'BSLS', BSLS: 'GRV', P: 'PSCR', LCTL: 'CAPS', RCTL: 'SLCK', PSCR: 'VOLD', SLCK: 'VOLU', PAUS: 'MUTE',
})) {
  assert.equal(cell(spaceFn,'KC_' + key), 'KC_' + out);
}
console.log('OK: Ctrl timing, Base volume chords, numpad-only mouse and drag, shortcuts, TKL/60% coverage, K5 VIA layout and diagrams');
