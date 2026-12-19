// Run with Node.js 20+; the two pinned simulator files are fetched once per run.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// Kanata v1.13.0, published in jtroo/jtroo.github.io.
const revision = 'b58d389cc5796b4b17b4626e63d081a4f571d2ae';
const root = 'https://raw.githubusercontent.com/jtroo/jtroo.github.io/' + revision + '/';
async function download(name, hash) {
  const response = await fetch(root + name);
  assert.ok(response.ok, name + ' HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, name);
  return bytes;
}

const [glue, wasm, config, viaFile, winFile, ...diagrams] = await Promise.all([
  download('kanata_wasm.js', 'dc5ff5e02753ac559cdfb1743076c66cff3894ed5d4760979716991c216d6e1e'),
  download('kanata_wasm_bg.wasm', '6b87bedf1a2f1f5f2943c4cc031ba1036d9ccb779a025dea5fe6344effab527c'),
  readFile(new URL('../src/kanata.kbd', import.meta.url), 'utf8'),
  readFile(new URL('../src/keychron-k5-pro-ansi-rgb.layout.json', import.meta.url), 'utf8'),
  readFile(new URL('../src/keychron-k5-pro-ansi-rgb-win.layout.json', import.meta.url), 'utf8'),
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
const cap = (layer, key) => diagrams[layer].match(new RegExp('<g id="key-' + key + '"[^>]*>([\\s\\S]*?)</g>'))[1];
const legend = (layer, key) => cap(layer, key).replace(/<title>.*?<\/title>|<[^>]+>|\s/g, '');
assert.equal(legend(0, 'ins'), 'SelectLine');
assert.match(cap(0, 'ins'), /Ctrl, Shift, Alt or Win/);
assert.equal(legend(1, 'ins'), '▽');
assert.equal(legend(1, 'n'), 'Ctrl+Shift+Tab');
assert.equal(legend(1, 'm'), 'Ctrl+Tab');
for (const [key, mnemonic] of [['n', 'Negative Move Tab'], ['m', 'Move Tab']]) {
  assert.ok(cap(1, key).includes(key.toUpperCase() + ' · ' + mnemonic + ' ('));
  assert.ok(config.includes(key.toUpperCase() + ': ' + mnemonic));
}
const neutral = '(defsrc ' + keys.join(' ') + ')\n(deflayer neutral ' + keys.join(' ') + ')';
const tap = (key) => 'd:' + key + ' t:24 u:' + key + ' t:5';
const trace = (cfg, inputs) => {
  const result = engine.simulate(cfg, 't:250 ' + inputs + ' t:220');
  assert.doesNotMatch(result, /Config or simulation input has error/);
  return result;
};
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

// A key pressed after Shift is released must not turn the queued parenthesis tap into a hold.
for (const pending of ['spc', 'ralt', 'rctl']) {
  for (const [shift, digit] of [['lsft', '9'], ['rsft', '0']]) {
    sameKeys(
      'd:' + pending + ' t:30 d:' + shift + ' t:20 u:' + shift + ' t:15 d:a t:35 u:a t:18 u:' + pending,
      'd:' + pending + ' t:5 d:lsft t:5 d:' + digit + ' t:5 u:lsft t:5 u:' + digit + ' t:5 ' + tap('a') + ' u:' + pending,
    );
  }
}

// Only physical Insert forks. G still runs the line macro, and synthetic Insert stays native.
const selectLine = tap('home') + ' d:lsft t:4 ' + tap('end') + ' u:lsft';
sameKeys(tap('ins'), selectLine);
sameKeys(fn + tap('ins') + ' u:spc', selectLine);
sameKeys(fn + tap('g') + ' u:spc', selectLine);
sameKeys(fn + tap('y') + ' u:spc', tap('ins'));
for (const [physical, modifier] of Object.entries({
  lctl: 'lctl', caps: 'lctl', lsft: 'lsft', rsft: 'rsft', lalt: 'lalt', lmet: 'lmet', rmet: 'rmet',
  rctl: 'lctl', ralt: 'lsft',
})) {
  const dualRole = physical === 'rctl' || physical === 'ralt';
  for (const delay of dualRole ? [185] : [8, 35, 185]) {
    for (const releaseModifierFirst of [false, true]) {
      const insert = (m) => 'd:' + m + ' t:' + delay + ' d:ins t:24 ' +
        (releaseModifierFirst ? 'u:' + m + ' t:5 u:ins' : 'u:ins t:5 u:' + m) + ' t:12 ' + tap('a');
      sameKeys(insert(physical), insert(modifier));
    }
  }
}
native('d:lctl t:5 d:lsft t:30 ' + tap('ins') + ' u:lsft t:8 u:lctl');
for (const [key, extra, modifier] of [['c', 'f14', 'lctl'], ['v', 'f15', 'lsft']]) {
  const expected = 'd:' + modifier + ' t:5 d:ins t:24 u:' + modifier + ' t:5 u:ins';
  sameKeys(fn + tap(key) + ' u:spc', expected);
  sameKeys(tap(extra), expected);
}

// Tapping N/M normally releases Ctrl each time. Caps keeps Ctrl down across a switcher sequence.
const negativeTab = 'd:lctl t:5 d:lsft t:5 d:tab t:24 u:lctl t:5 u:lsft t:5 u:tab';
const moveTab = 'd:lctl t:5 d:tab t:24 u:lctl t:5 u:tab';
sameKeys(fn + tap('n') + ' ' + tap('m') + ' u:spc', negativeTab + ' t:5 ' + moveTab);
sameKeys(fn + 'd:m t:12 u:spc t:12 u:m t:10 ' + tap('m'), moveTab + ' t:10 ' + tap('m'));
for (const prefix of [fn + 'd:caps t:8 ', 'd:caps t:8 ' + fn]) {
  for (const [physical, out] of Object.entries({ t: 'tab', u: 'pgup', o: 'pgdn', ins: 'ins', y: 'ins' })) {
    sameKeys(prefix + tap(physical) + ' u:caps u:spc', 'd:lctl t:5 ' + tap(out) + ' u:lctl');
  }
  sameKeys(prefix + tap('m') + ' ' + tap('n') + ' ' + tap('m') + ' u:caps u:spc',
    'd:lctl t:5 ' + tap('tab') + ' d:lsft t:5 d:tab t:24 u:lsft t:5 u:tab t:5 ' + tap('tab') + ' u:lctl');
}
for (const key of ['n', 'm', '=', '-']) {
  native(tap(key));
  sameKeys('d:rsft t:185 ' + tap(key) + ' u:rsft', 'd:rsft t:185 ' + tap(key) + ' u:rsft');
}
for (const key of ['pgup', 'pgdn']) {
  sameKeys('d:rctl t:185 ' + tap(key) + ' u:rctl', 'd:lctl t:185 ' + tap(key) + ' u:lctl');
}
// Left-side Ctrl+Shift targets in the K5 shortcut review, and the two-hand alternatives.
const leftTargets = ['1', '5', '`', ...'qwertasdfgzxcvb', 'f2', 'f3', 'f5', 'spc', 'tab'];
for (const key of leftTargets) {
  const twoHolds = (x, y) => 'd:' + x + ' t:12 d:' + y + ' t:185 ' + tap(key) + ' u:' + y + ' t:5 u:' + x;
  sameKeys(twoHolds('caps', 'lsft'), twoHolds('lctl', 'lsft'));
  sameKeys(twoHolds('rctl', 'ralt'), twoHolds('lctl', 'lsft'));
  sameKeys(twoHolds('ralt', 'rctl'), twoHolds('lsft', 'lctl'));
}
for (const key of ['2', '3', '5']) {
  sameKeys('d:caps t:12 d:lsft t:152 ' + fn + tap(key) + ' u:spc u:lsft u:caps',
    'd:lctl t:12 d:lsft t:152 ' + tap('f' + key) + ' u:lsft u:lctl');
}
sameKeys('d:caps t:12 d:rsft t:50 ' + tap('t') + ' u:rsft u:caps',
  'd:lctl t:12 d:rsft t:50 ' + tap('t') + ' u:rsft u:lctl');
sameKeys('d:rctl t:185 d:ralt t:190 d:lalt t:12 ' + tap('t') + ' u:lalt u:ralt u:rctl',
  'd:lctl t:185 d:lsft t:190 d:lalt t:12 ' + tap('t') + ' u:lalt u:lsft u:lctl');
sameKeys(fn + tap('esc') + ' u:spc', 'd:lctl t:5 d:lsft t:5 d:esc t:24 u:lctl t:5 u:lsft t:5 u:esc');
for (const [key, dir] of [[',', 'left'], ['.', 'rght']]) {
  sameKeys(fn + 'd:rsft t:180 ' + tap(key) + ' u:rsft u:spc',
    'd:rsft t:180 d:lctl t:5 d:' + dir + ' t:24 u:lctl t:5 u:' + dir + ' u:rsft');
}
for (const key of ['rctl', 'ralt']) {
  sameKeys('d:' + key + ' t:12 ' + tap('ins') + ' u:' + key, 'd:' + key + ' t:12 ' + tap('ins') + ' u:' + key);
}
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
// Releasing the opposite direction resumes the move or scroll that is still held.
const mouseAction = key => mouseMoves[key] ? 'out🖰:move ' + mouseMoves[key] : 'scroll:' + mouseWheels[key];
for (const [a, b] of [['kp4', 'kp6'], ['kp8', 'kp5'], ['kp7', 'kp9']]) {
  for (const [held, opposite] of [[a, b], [b, a]]) {
    const inputs = fn + 'd:' + held + ' t:156 d:' + opposite + ' t:123 u:' + opposite + ' t:128 u:' + held + ' t:15 u:spc';
    const actions = events(inputs).map(event => event.split(',')[0]);
    const changes = actions.filter((action, i) => action !== actions[i - 1]);
    assert.deepEqual(changes, [held, opposite, held].map(mouseAction), inputs);
  }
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
const [base, spaceFn, raw, unused] = via.layers;
for (const layer of via.layers) {
  assert.equal(layer.length, 6 * 21);
  assert.deepEqual(layer.map(k => k === 'KC_NO'), raw.map(k => k === 'KC_NO'));
}
assert.equal(new Set(raw.filter(k => k !== 'KC_NO')).size, 108);
// Anchor the physical positions in the 6 x 21 matrix before using the raw layer as an index.
assert.deepEqual([raw[3 * 21], raw[5 * 21], raw[21 + 14]], ['KC_CAPS', 'KC_LCTL', 'KC_INS']);
assert.deepEqual(unused, raw.map(k => k === 'KC_NO' ? 'KC_NO' : 'KC_TRNS'));
const cell = (layer, physical) => {
  const index = raw.indexOf(physical);
  assert.notEqual(index, -1, physical);
  return layer[index];
};
for (const [key, code] of Object.entries({
  KC_TAB: 'KC_TAB', KC_NLCK: 'KC_EQL', KC_LSFT: 'KC_LSPO', KC_RSFT: 'KC_RSPC',
  KC_F14: 'C(KC_INS)', KC_F15: 'S(KC_INS)',
  KC_RALT: 'MT(MOD_LSFT,KC_RALT)', KC_RCTL: 'MT(MOD_LCTL,KC_RCTL)',
})) {
  assert.equal(cell(base, key), code);
}
assert.equal(cell(spaceFn, 'KC_TAB'), 'KC_APP');
assert.equal(cell(spaceFn, 'KC_QUOT'), 'KC_TRNS');
assert.equal(cell(spaceFn, 'KC_DEL'), 'C(A(KC_DEL))');
assert.equal(cell(spaceFn, 'KC_CAPS'), 'KC_TRNS');
assert.equal(cell(spaceFn, 'KC_N'), 'C(S(KC_TAB))');
assert.equal(cell(spaceFn, 'KC_M'), 'C(KC_TAB)');
assert.equal(cell(spaceFn, 'KC_Y'), 'KC_INS');
assert.equal(cell(spaceFn, 'KC_G'), 'MACRO(0)');
assert.equal(cell(spaceFn, 'KC_INS'), 'KC_TRNS');
assert.equal(cell(spaceFn, 'KC_C'), 'C(KC_INS)');
assert.equal(cell(spaceFn, 'KC_V'), 'S(KC_INS)');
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
for (const [key, out] of Object.entries({
  B: 'PAUS', SLSH: 'BSLS', BSLS: 'GRV', P: 'PSCR', RCTL: 'SLCK', PSCR: 'VOLD', SLCK: 'VOLU', PAUS: 'MUTE',
})) {
  assert.equal(cell(spaceFn,'KC_' + key), 'KC_' + out);
}

// Both standalone switch positions bind Insert directly to M0 and share SpaceFn #3.
const win = JSON.parse(winFile);
const winBase = base.slice();
winBase[raw.indexOf('KC_SPC')] = 'LT(3,KC_SPC)';
assert.deepEqual(win, { ...via, layers: [winBase, unused, winBase, spaceFn] });
for (const [profile, main, fnLayer] of [[via, 0, 1], [win, 0, 3], [win, 2, 3]]) {
  const baseKey = key => cell(profile.layers[main], key);
  const fnKey = key => {
    const action = cell(profile.layers[fnLayer], key);
    return action === 'KC_TRNS' ? baseKey(key) : action;
  };
  assert.equal(baseKey('KC_SPC'), 'LT(' + fnLayer + ',KC_SPC)');
  assert.equal(baseKey('KC_LCTL'), 'KC_LCTL');
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    assert.equal(baseKey('KC_' + letter), 'KC_' + letter);
  }
  assert.equal(fnKey('KC_LCTL'), 'KC_CAPS');
  assert.equal(fnKey('KC_T'), 'KC_TAB');
  for (const action of [baseKey, fnKey]) {
    assert.equal(action('KC_CAPS'), 'KC_LCTL');
    assert.equal(action('KC_INS'), 'MACRO(0)');
  }
}
// The only layer keys in either export are the standalone Space holds.
for (const [profile, expected] of [[via, ['LT(1,KC_SPC)']], [win, ['LT(3,KC_SPC)', 'LT(3,KC_SPC)']]]) {
  assert.deepEqual(profile.layers.flat().filter(k => /^(LT|LM|MO|TG|TO|TT|DF|OSL)\(/.test(k)), expected);
}
console.log('OK: Kanata Insert fork, VIA plain Ctrl and line macro, N/M tab switching, Ctrl timing, volume chords, mouse/drag, TKL/60% and diagrams');

// Optional full event comparison, including timings. Requires a checkout with the original revision.
if (process.argv.includes('--compare')) {
  const { execFileSync } = await import('node:child_process');
  const before = execFileSync('git', ['show', '7217e9d9920d692f9cb11402dca9fdf6bad756b0:src/kanata.kbd'],
    { cwd: new URL('../', import.meta.url), encoding: 'utf8' });
  assert.equal(createHash('sha256').update(before).digest('hex'), 'a83c7e7517090d500ced604eeb88663539f8bfe283f8eaa612c80b1db035d8eb');
  const down = (k, ms) => 'd:' + k + ' t:' + ms + ' ';
  const up = k => ' u:' + k + ' t:5 ';
  let total = 0, changes = 0;
  function compare(input, allowed) {
    total++;
    if (trace(before, input) === trace(config, input)) return;
    assert.ok(allowed, 'Unexpected change: ' + input);
    changes++;
  }
  for (const k of keys) {
    for (const press of [tap(k), down(k, 210) + up(k)]) {
      compare(press, false);
      if (k !== 'spc') compare(fn + press + up('spc'), k === 'n' || k === 'm');
    }
    for (const m of ['lctl', 'caps', 'lsft', 'rsft', 'lalt', 'lmet', 'rmet', 'rctl', 'ralt']) {
      if (m === k) continue;
      compare(down(m, 185) + tap(k) + up(m), k === 'ins');
      if (k === 'spc') continue;
      for (const prefix of [down(m, 185) + fn, fn + down(m, 185)]) {
        compare(prefix + tap(k) + up(m) + up('spc'), ['ins', 'n', 'm'].includes(k));
      }
    }
  }
  const typing = [...'abcdefghijklmnopqrstuvwxyz', ',', '.', '/', ';', "'", 'spc', 'tab', '-', '='];
  for (const a of typing) for (const b of typing) {
    if (a !== b) compare(down(a, 44) + down(b, 28) + up(a) + up(b), false);
  }
  console.log('Compared against 7217e9d:', total, 'sequences,', total - changes, 'identical,', changes, 'targeted changes');
}
