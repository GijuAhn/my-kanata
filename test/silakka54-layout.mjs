import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Vial matrix order. The right half is stored from the outside toward the split.
const positions = [
  ['Esc', '1', '2', '3', '4', '5'],
  ['Tab', 'Q', 'W', 'E', 'R', 'T'],
  ['LCtrl', 'A', 'S', 'D', 'F', 'G'],
  ['LShift', 'Z', 'X', 'C', 'V', 'B'],
  [null, null, null, 'L3', 'L2', 'L1'],
  ['Backspace', '0', '9', '8', '7', '6'],
  ['\\', 'P', 'O', 'I', 'U', 'Y'],
  ["'", ';', 'L', 'K', 'J', 'H'],
  ['RShift', '/', '.', ',', 'M', 'N'],
  [null, null, null, 'R3', 'R2', 'R1'],
];
const physical = new Map(positions.flatMap((row, r) => row.flatMap((key, c) => key ? [[key, [r, c]]] : [])));
const transparent = 'KC_TRNS';
const keycode = (key) => `KC_${key}`;
const codeAt = (layout, n, key) => {
  const [row, col] = physical.get(key);
  return layout[n]?.[row]?.[col];
};
const resolvesTo = (layout, active, key) => [...active, 0].sort((a, b) => b - a)
  .map((n) => codeAt(layout, n, key)).find((code) => code !== transparent);
const has = (layout, n, bindings) => Object.entries(bindings)
  .every(([key, code]) => codeAt(layout, n, key) === code);
function leftFinger(key) {
  if (key === 'A') return 'ring';
  const [row, col] = physical.get(key);
  return row === 4 ? 'thumb' : ['pinky', 'pinky', 'ring', 'middle', 'index', 'index'][col];
}

function finger(key) {
  const [row, col] = physical.get(key);
  return row < 5 ? 'left-' + leftFinger(key) : 'right-' + ['pinky', 'pinky', 'ring', 'middle', 'index', 'index'][col];
}

const onLeft = (key) => physical.get(key)[0] < 5;
const layerTap = (code) => /^LT([1-7])\((KC_[A-Z0-9_]+)\)$/.exec(code);
const tapped = (code) => layerTap(code)?.[2] ?? code;
const homeRowLayers = { A: 5, S: 2, D: 4, F: 3 };
const functionPositions = ['M', ',', '.', 'J', 'K', 'L', 'U', 'I', 'O', '7', '8', '9'];
const keypadPositions = [...functionPositions.slice(0, 9), 'R2'];
const activeLayers = [1, 2, 3, 4, 5];

const digitSymbols = [...'!@#$%^&*'];
const symbolCodes = {
  ...Object.fromEntries(digitSymbols.map((symbol, i) => [symbol, `LSFT(KC_${i + 1})`])),
  '[': 'KC_LBRACKET', ']': 'KC_RBRACKET', '{': 'LSFT(KC_LBRACKET)', '}': 'LSFT(KC_RBRACKET)',
  '(': 'LSFT(KC_9)', ')': 'LSFT(KC_0)', '-': 'KC_MINUS', '=': 'KC_EQUAL', '_': 'LSFT(KC_MINUS)',
  '<': 'LSFT(KC_COMMA)', '>': 'LSFT(KC_DOT)', '\\': 'KC_BSLASH', '|': 'LSFT(KC_BSLASH)',
  '`': 'KC_GRAVE', '~': 'LSFT(KC_GRAVE)', ':': 'LSFT(KC_SCOLON)', '+': 'LSFT(KC_EQUAL)',
};
const bracketEdges = { '()': '60', '[]': 'YP', '{}': 'H;', '<>': 'N/' };
const bracketPairs = Object.keys(bracketEdges);
const operators = ['->', '=>', '!=', '<=', '>=', '-=', '+='];
const mouseByKeypad = {
  KC_KP_7: 'KC_WH_U', KC_KP_8: 'KC_MS_U', KC_KP_9: 'KC_WH_D',
  KC_KP_4: 'KC_MS_L', KC_KP_5: 'KC_MS_D', KC_KP_6: 'KC_MS_R',
  KC_KP_1: 'KC_BTN4', KC_KP_2: 'KC_BTN3', KC_KP_3: 'KC_BTN5',
  KC_KP_0: 'KC_BTN1', KC_KP_PLUS: 'KC_BTN2',
};
const samples = [
  '#include <stdio.h>\nint copy_item(Node *node, int n) {\n  if (node != NULL && n >= 0) { value[n] = node->next->id; }\n  n -= 1;\n  printf("value=%d\\n", value[0]);\n  return n <= 2 ? 0 : n - 1;\n}',
  'const kept = items.filter((x) => x.total >= 0 && x.id !== "");\nconst list = [...kept, ...extra_items];\nconst msg = `id=${list[0].id}`;\nobj[key] = { label: msg, score: n - 1 };\ntotal += value;',
  '@Override\npublic String getLabel(int[] values) {\n  List<Integer> matches = new ArrayList<>();\n  for (int i = 0; i < values.length; i++) {\n    if (values[i] != 0 && (mask & FLAG) > 0) { return "v=" + values[i]; }\n  }\n  return "";\n}',
  '@cache\ndef read_value(items: list[int], limit: int = 2) -> dict[str, int]:\n    if limit <= 0 or len(items) >= limit:\n        return {"total": sum(items[:limit]), "n_items": len(items)}\n    limit -= 1\n    return {"error": -1}',
  '제목: 2차 검토 요청 (오늘 14:00)\n[초안] 예산안 - 표 2와 첨부 파일을 확인 부탁드립니다.\nSubject: Report follow-up (draft #2)\nPlease review sections 2-4; email finance@example.com with the total (tax included).',
];

function permutations(items) {
  if (items.length === 0) return [[]];
  return items.flatMap((item, i) => permutations(items.filter((_, j) => j !== i)).map((tail) => [item, ...tail]));
}

function signRoutes(getCode) {
  const codes = new Map(Object.entries(symbolCodes).map(([symbol, code]) => [code, symbol]));
  const routes = {};
  for (const key of physical.keys()) {
    const code = getCode(key);
    for (const [symbol, shift] of [[codes.get(code), false], [codes.get(`LSFT(${code})`), true]]) {
      if (symbol !== undefined) (routes[symbol] ??= []).push({ key, shift });
    }
  }
  return routes;
}

function symbolMetrics(routes) {
  const direct = (symbol) => (routes[symbol] ?? []).filter(({ shift }) => !shift);
  const differentFingers = ([a, b], acceptPair) => direct(a).some(({ key: first }) =>
    direct(b).some(({ key: second }) => finger(first) !== finger(second) && acceptPair(first, second)));
  const operatorCount = operators.filter((pair) => differentFingers(pair, () => true)).length;
  const bracketCount = bracketPairs.filter((pair) =>
    differentFingers(pair, (first, second) => first + second === bracketEdges[pair])).length;
  // A cost unit is one step from the home row or one extra column at the inside edge.
  // Require one more unit for Shift and two for same-finger transitions.
  // Keep the best accumulated cost for each route, so aliases are usable in both directions.
  const reachCost = samples.reduce((total, sample) => {
    let previous = [{ cost: 0 }];
    let count = 0;
    for (const char of sample) {
      const isSymbol = Boolean(routes[char]);
      const plainKey = char.toUpperCase();
      const plainRow = physical.get(plainKey)?.[0];
      const choices = routes[char] ?? [{ key: plainRow !== undefined && plainRow % 5 < 4 ? plainKey : undefined }];
      count += Number(isSymbol);
      previous = choices.map(({ key, shift }) => {
        let reach = 0;
        if (isSymbol) {
          const [row, col] = physical.get(key);
          reach = Math.abs(row % 5 - 2) + Number(col === 5) + 0.5 * Number(col === 0) + Number(shift);
        }
        const cost = Math.min(...previous.map((prior) => {
          const sameFinger = (isSymbol || prior.isSymbol) && key && prior.key && key !== prior.key
            && finger(key) === finger(prior.key);
          return prior.cost + (sameFinger ? 2 : 0);
        }));
        return { key, isSymbol, cost: cost + reach };
      });
    }
    return total + (count ? Math.min(...previous.map(({ cost }) => cost)) / count : 0) / samples.length;
  }, 0);
  return { bracketCount, operatorCount, reachCost };
}

function padColumns() {
  const rightRows = positions.slice(6, 9).map((row) => [...row].reverse());
  const rightFingers = ['index', 'index', 'middle', 'ring', 'pinky', 'pinky'];
  return [0, 1, 2, 3].filter((start) => rightRows.every((row) => {
    const fingers = row.slice(start, start + 3).map((_, offset) => rightFingers[start + offset]);
    return new Set(fingers).size === 3 && !fingers.includes('pinky');
  }));
}

function fixedSignBindings() {
  const fixed = { F: 'KC_MINUS', V: 'LSFT(KC_MINUS)', '\\': 'KC_GRAVE' };
  for (const [i, glyph] of digitSymbols.entries()) fixed[keypadPositions[i]] = symbolCodes[glyph];
  for (const [pair, keys] of Object.entries(bracketEdges)) {
    fixed[keys[0]] = symbolCodes[pair[0]];
    fixed[keys[1]] = symbolCodes[pair[1]];
  }
  return fixed;
}

// Compare reach on the samples independently of the approved physical bindings.
function optimizeSymbols() {
  const fixed = fixedSignBindings();
  const slots = [...'789O'];
  let best;
  let tested = 0;
  let eligible = 0;
  for (const glyphs of permutations(['+', '=', ':', '\\'])) {
    const bindings = { ...fixed, ...Object.fromEntries(glyphs.map((glyph, i) => [slots[i], symbolCodes[glyph]])) };
    const ranked = symbolMetrics(signRoutes((key) => bindings[key]));
    tested += 1;
    if (ranked.bracketCount !== bracketPairs.length || ranked.operatorCount !== operators.length) continue;
    eligible += 1;
    if (!best || ranked.reachCost < best.reachCost) best = { ...ranked, bindings };
  }
  return { ...best, tested, eligible };
}

const modifierMasks = {
  KC_LCTRL: 1, KC_LSHIFT: 2, KC_LALT: 4,
  'LCTL(KC_LSHIFT)': 3, 'C_S(KC_NO)': 3, 'LCA(KC_NO)': 5,
  'LSA(KC_NO)': 6, 'MEH(KC_NO)': 7,
};
const leftKeys = [...physical.keys()].filter((key) => physical.get(key)[0] < 5);
const expectedSpaceFn = {
  Esc: 'C_S(KC_ESCAPE)', Tab: 'KC_APPLICATION', Q: 'KC_LBRACKET', W: 'KC_RBRACKET',
  E: 'KC_ESCAPE', R: 'KC_ENTER', T: 'KC_TAB', A: 'KC_LALT', S: 'KC_SPACE', D: 'KC_DELETE',
  F: 'KC_BSPACE', G: 'M0', Z: 'LCTL(KC_Z)', X: 'LCTL(KC_X)', C: 'LCTL(KC_INSERT)',
  V: 'LSFT(KC_INSERT)', B: 'KC_PAUSE', Y: 'KC_INSERT', U: 'KC_PGUP', I: 'KC_UP', O: 'KC_PGDOWN',
  P: 'KC_PSCREEN', H: 'KC_HOME', J: 'KC_LEFT', K: 'KC_DOWN', L: 'KC_RIGHT', ';': 'KC_END',
  N: 'C_S(KC_TAB)', M: 'LCTL(KC_TAB)', ',': 'LCTL(KC_LEFT)', '.': 'LCTL(KC_RIGHT)', '/': 'KC_BSLASH',
  '\\': 'KC_GRAVE', "'": 'KC_QUOTE',
};

function countFunctionChords(layout, fPositions, occupiedFinger) {
  const modifiers = leftKeys.flatMap((key) => {
    const mask = modifierMasks[resolvesTo(layout, [3], key)];
    const finger = leftFinger(key);
    return mask && finger !== occupiedFinger ? [{ mask, finger }] : [];
  });
  return fPositions.reduce((sum, key) => {
    const targetFinger = onLeft(key) ? leftFinger(key) : undefined;
    if (targetFinger && targetFinger === occupiedFinger) return sum;
    const available = modifiers.filter(({ finger }) => finger !== targetFinger);
    const masks = new Set(available.map(({ mask }) => mask));
    for (const first of available) {
      for (const second of available) {
        if (first.finger !== second.finger) masks.add(first.mask | second.mask);
      }
    }
    return sum + masks.size;
  }, 0);
}

const initials = ['r', 'R', 's', 'e', 'E', 'f', 'a', 'q', 'Q', 't', 'T', 'd', 'w', 'W', 'c', 'z', 'x', 'v', 'g'];
const vowels = ['k', 'o', 'i', 'O', 'j', 'p', 'u', 'P', 'h', 'hk', 'ho', 'hl', 'y', 'n', 'nj', 'np', 'nl', 'b', 'm', 'ml', 'l'];
const finals = ['', 'r', 'R', 'rt', 's', 'sw', 'sg', 'e', 'f', 'fr', 'fa', 'fq', 'ft', 'fx', 'fv', 'fg', 'a', 'q', 'qt', 't', 'T', 'd', 'w', 'c', 'z', 'x', 'v', 'g'];
const sampleLetters = samples.map((sample) => sample.replace(/[가-힣]/g, (char) => {
  const syllable = char.codePointAt(0) - 0xac00;
  return initials[Math.floor(syllable / 588)] + vowels[Math.floor(syllable / 28) % 21] + finals[syllable % 28];
}).replace(/[^a-z]/gi, '').toUpperCase()).join('');

function holdPaths(layout) {
  return layout.flatMap((_, source) => [...physical.keys()].flatMap((key) => {
    const hold = layerTap(codeAt(layout, source, key));
    return hold ? [{ source, key, destination: Number(hold[1]), tap: hold[2] }] : [];
  }));
}

function isolatedLayer(layout, n) {
  return [...physical.keys()].every((key) => !layerTap(resolvesTo(layout, [n], key)));
}

function parseVial(file) {
  return { ...JSON.parse(file), uid: /"uid"\s*:\s*(\d+)/.exec(file)?.[1] };
}

function score(data, sourceUid, optimum) {
  const { layout, settings } = data;
  const value = (n, key) => codeAt(layout, n, key);
  const only = (n, side, codes) => [...physical.keys()].every((key) => {
    const onLeft = physical.get(key)[0] < 5;
    return !codes.test(value(n, key)) || onLeft === (side === 'left');
  });
  const sameAcrossLayers = (key, code) => [0, 1, 2, 3, 4, 5, 6, 7].every((n) =>
    resolvesTo(layout, [n], key) === code);

  const paths = holdPaths(layout);
  const gate = (n) => paths.find(({ destination }) => destination === n);
  const fPath = gate(3);
  const numPath = gate(4);
  const symbolPath = gate(2);
  const mousePath = gate(5);
  const immediateBackspace = ['Backspace', 'R2'].some((key) => value(0, key) === 'KC_BSPACE'
    && resolvesTo(layout, [1], key) === 'KC_BSPACE');

  const thumbPoints = 4 * Number(value(0, 'L1') === 'LT1(KC_SPACE)')
    + 4 * Number(sameAcrossLayers('R1', 'KC_ENTER'))
    + 2 * Number(immediateBackspace)
    + 2 * Number(has(layout, 0, { L3: 'KC_LGUI', L2: 'KC_LALT', R2: 'KC_RALT' }));

  const fKeys = [...physical.keys()].filter((key) => /^KC_F\d+$/.test(value(3, key)));
  const fPattern = functionPositions.every((key, i) => value(3, key) === `KC_F${i + 1}`);
  const onlyRightF = fKeys.length === 12 && fKeys.every((key) => !onLeft(key)) && layout.every((rows, index) =>
    index === 3 || rows.flat().every((code) => !/^KC_F\d+$/.test(code)));
  const occupiedFinger = fPath && onLeft(fPath.key) ? leftFinger(fPath.key) : undefined;
  const functionChords = fPath ? countFunctionChords(layout, fKeys, occupiedFinger) : 0;
  const numPattern = keypadPositions.every((key, i) => value(4, key) === `KC_KP_${(i + 1) % 10}`);
  const numLock = ['6', '7'].some((key) => value(4, key) === 'KC_NUMLOCK');
  const numControl = numLock && has(layout, 4, { '8': 'KC_KP_SLASH', '9': 'KC_KP_ASTERISK',
    '0': 'KC_KP_MINUS', '/': 'KC_KP_DOT', "'": 'KC_KP_ENTER', P: 'KC_KP_PLUS' })
    && numPath && only(4, 'right', /^KC_(KP_|NUMLOCK)/);
  const superworkNumTop = has(layout, 4, { '6': 'KC_NUMLOCK', '7': 'KC_EQUAL' });
  const sharedDigits = keypadPositions.slice(0, 9).filter((key, i) =>
    value(4, key) === `KC_KP_${i + 1}` && value(3, key) === `KC_F${i + 1}`).length;
  const padPoints = 3 * Number(fPattern) + Number(onlyRightF) + 4 * functionChords / 84
    + 3 * Number(numPattern) + Number(numControl) + 2 * Number(superworkNumTop) + 2 * sharedDigits / 9;

  const plain = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'].every((key) => tapped(value(0, key)) === keycode(key))
    && tapped(value(0, 'Tab')) === 'KC_TAB'
    && has(layout, 0, { Esc: 'KC_ESCAPE', ',': 'KC_COMMA', '.': 'KC_DOT', ';': 'KC_SCOLON',
      '/': 'KC_SLASH', "'": 'KC_QUOTE', LShift: 'KC_LSPO', RShift: 'KC_RSPC' })
    && Number.isInteger(settings[3]) && (settings[3] & 1) === 0;
  const routes = signRoutes((key) => value(2, key));
  const { bracketCount, operatorCount, reachCost } = symbolMetrics(routes);
  const allSymbols = Object.keys(routes).length === Object.keys(symbolCodes).length;
  const timedLetters = [...sampleLetters].filter((key) => layerTap(value(0, key))).length;
  const shortcutKeys = ['A', 'S', 'D', 'F', 'Tab'];
  const immediateShortcuts = shortcutKeys.filter((key) => value(0, key) === keycode(key.toUpperCase())).length;
  // Count glyphs once, even if a Shift shortcut also produces the same glyph.
  const oppositeSymbols = symbolPath ? Object.values(routes).filter((paths) =>
    paths.some(({ key }) => onLeft(key) !== onLeft(symbolPath.key))).length : 0;
  const symbolPoints = 2 * Number(plain) + 2 * (1 - timedLetters / sampleLetters.length)
    + immediateShortcuts / shortcutKeys.length
    + 3 * oppositeSymbols / Object.keys(symbolCodes).length + bracketCount / bracketPairs.length
    + 2 * operatorCount / operators.length + (allSymbols ? Math.min(1, optimum.reachCost / reachCost) : 0);

  const expectedAnsi = [
    ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'].map(keycode),
    ...Array.from({ length: 12 }, (_, i) => `KC_F${i + 1}`),
    ...'GRAVE MINUS EQUAL LBRACKET RBRACKET BSLASH SCOLON QUOTE COMMA DOT SLASH'.split(' ').map(keycode),
    ...'TAB ENTER BSPACE SPACE CAPSLOCK ESCAPE APPLICATION LSHIFT RSHIFT LCTRL RCTRL LALT RALT LGUI RGUI'.split(' ').map(keycode),
    ...'PSCREEN SCROLLLOCK PAUSE INSERT DELETE HOME END PGUP PGDOWN UP LEFT DOWN RIGHT'.split(' ').map(keycode),
  ];
  assert.equal(new Set(expectedAnsi).size, 87);
  const outputs = new Set(layout.flat(2));
  for (const code of [...outputs]) {
    const tap = /^LT\d+\((KC_[A-Z0-9_]+)\)$/.exec(code)?.[1];
    if (tap) outputs.add(tap);
  }
  if (outputs.has('KC_LSPO')) outputs.add('KC_LSHIFT');
  if (outputs.has('KC_RSPC')) outputs.add('KC_RSHIFT');
  const ansi = expectedAnsi.filter((key) => outputs.has(key)).length;
  const editing = ['LCTL(KC_A)', 'LSA(KC_ESCAPE)', 'LALT(KC_ESCAPE)', 'KC_VOLD', 'KC_VOLU', 'KC_MUTE',
    'C_S(KC_ESCAPE)', 'M0', 'LCTL(KC_Z)', 'LCTL(KC_X)', 'LCTL(KC_INSERT)', 'LSFT(KC_INSERT)']
    .every((code) => outputs.has(code)) && resolvesTo(layout, [1], 'LCtrl') === 'KC_LCTRL';
  const mouseOutputs = new Set(layout[5].slice(5).flat());
  const mouse = mousePath && Object.values(mouseByKeypad).every((code) => mouseOutputs.has(code));
  const superworkPoints = 4 * ansi / 87 + 2 * Number(editing) + 2 * Number(mouse);

  const expectations = {
    Esc: 'KC_ESCAPE', Tab: 'KC_TAB', LCtrl: 'KC_LCTRL', LShift: 'KC_LSPO', RShift: 'KC_RSPC',
    Backspace: 'KC_BSPACE', '\\': 'KC_BSLASH', "'": 'KC_QUOTE',
    L3: 'KC_LGUI', L2: 'KC_LALT', R2: 'KC_RALT', R3: 'KC_RCTRL',
  };
  const anchors = Object.entries(expectations).filter(([key, code]) => tapped(value(0, key)) === code).length;
  const familiarRoutes = Object.entries(expectedSpaceFn);
  const retainedSpaceFn = familiarRoutes.filter(([key, code]) => tapped(resolvesTo(layout, [1], key)) === code).length;
  const familiarFModifiers = resolvesTo(layout, [3], 'L2') === 'KC_LALT'
    && has(layout, 3, { LCtrl: 'KC_LCTRL', LShift: 'KC_LSHIFT', Q: 'LCTL(KC_LSHIFT)' }) && functionChords === 84
    && value(3, 'Tab') === transparent;
  const signAnchors = digitSymbols.filter((glyph, i) => {
    const key = keypadPositions[i];
    return value(4, key) === `KC_KP_${i + 1}` && value(2, key) === symbolCodes[glyph];
  }).length;
  const learningPoints = 6 * anchors / Object.keys(expectations).length + 3 * retainedSpaceFn / familiarRoutes.length
    + 3 * signAnchors / digitSymbols.length + 2 * Number(familiarFModifiers);

  const onlyHold = layout.flat(2).every((code) => !/^(?:TG|TO|TT|MO|OSL|OSM|TD|DF|PDF|LM)\(/.test(code));
  const targetRight = { 1: true, 2: Boolean(routes['[']?.some(({ key }) => !onLeft(key))), 3: onlyRightF, 4: true, 5: true };
  const leftToRight = paths.filter(({ key, destination }) => onLeft(key) && targetRight[destination]).length;
  const direct = activeLayers.filter((n) => gate(n)?.source === 0).length;
  const mnemonic = Object.entries(homeRowLayers).filter(([key, n]) => gate(n)?.key === key).length;
  const isolated = activeLayers.filter((n) => isolatedLayer(layout, n)).length;
  const measuredSettings = settings[7] === 150 && [22, 23, 24, 25, 26, 27].every((id) => settings[id] === 0);
  const accessPoints = leftToRight + direct + mnemonic + isolated + Number(measuredSettings);

  const sameMatrix = layout.length === 8 && layout.every((rows) => rows.length === positions.length
    && rows.every((row, r) => row.length === 6 && row.every((code, c) =>
      positions[r][c] === null ? code === -1 : typeof code === 'string')));
  const template = data.version === 1 && data.vial_protocol === 6 && data.via_protocol === 9
    && data.encoder_layout.length === 8 && data.encoder_layout.every((entry) => entry.length === 0)
    && layout.slice(6).flat(2).every((code) => code === -1 || code === transparent);
  const dynamic = data.combo.every((entry) => entry.every((key) => key === 'KC_NO'))
    && data.tap_dance.every((entry) => entry.slice(0, 4).every((key) => key === 'KC_NO'))
    && data.key_override.every((entry) => entry.trigger === 'KC_NO' && entry.replacement === 'KC_NO')
    && data.alt_repeat_key.every((entry) => entry.keycode === 'KC_NO' && entry.alt_keycode === 'KC_NO');
  const macro = JSON.stringify(data.macro[0]) === JSON.stringify([
    ['down', 'KC_HOME'], ['up', 'KC_HOME'], ['down', 'KC_LSHIFT', 'KC_END'], ['up', 'KC_END', 'KC_LSHIFT'],
  ]) && data.macro.slice(1).every((entry) => entry.length === 0);
  const vialPoints = 2 * Number(data.uid === sourceUid && data.uid === '5751176265195704471') + 2 * Number(sameMatrix)
    + Number(template) + Number(dynamic) + 2 * Number(macro);
  return { accessPoints, thumbPoints, padPoints, symbolPoints, superworkPoints, vialPoints, learningPoints, functionChords, ansi, reachCost,
    bracketCount, operatorCount, routes, oppositeSymbols, signAnchors, anchors, retainedSpaceFn, onlyHold, direct, isolated, mnemonic, leftToRight,
    timedLetters, immediateShortcuts, sharedDigits };
}

const file = parseVial(await readFile(new URL('../src/silakka54-superwork.vil', import.meta.url), 'utf8'));
const oldFile = await readFile(new URL('../assets/Silakka54_v3.3_20260419(optiwork-combo).vil', import.meta.url), 'utf8');
const sourceUid = parseVial(oldFile).uid;
const optimum = optimizeSymbols();
const report = (name, input) => {
  const result = score(input, sourceUid, optimum);
  const { accessPoints, thumbPoints, padPoints, symbolPoints, superworkPoints, vialPoints, learningPoints,
    functionChords, ansi, reachCost, timedLetters } = result;
  const total = accessPoints + thumbPoints + padPoints + symbolPoints + superworkPoints + vialPoints + learningPoints;
  console.log(`${name}: ${total.toFixed(2)}/100, 10 points pending on hardware`);
  console.log(`  Access ${accessPoints.toFixed(2)}/20 | Learning ${learningPoints.toFixed(2)}/14 | Thumb ${thumbPoints}/12 | F/Num ${padPoints.toFixed(2)}/16 | Work ${symbolPoints.toFixed(2)}/12 | Superwork ${superworkPoints}/8 | Vial ${vialPoints}/8`);
  console.log(`  Direct from Base ${result.direct}/5 | Left hold/right action ${result.leftToRight}/5 | A/S/D/F associations ${result.mnemonic}/4 | Active layers without hold selectors ${result.isolated}/5`);
  console.log(`  Familiar keys ${result.anchors}/12 | SpaceFn routes ${result.retainedSpaceFn}/${Object.keys(expectedSpaceFn).length} | Digit/Sign matches ${result.signAnchors}/${digitSymbols.length} | Base letters on tap-hold keys ${timedLetters}/${sampleLetters.length} | Immediate shortcut keys ${result.immediateShortcuts}/5`);
  console.log(`  Shared F/Digit positions ${result.sharedDigits}/9 | F+modifier ${functionChords}/84 | ANSI ${ansi}/87 | paired brackets ${result.bracketCount}/${bracketPairs.length} | operator transitions ${result.operatorCount}/${operators.length} | symbol reach ${reachCost.toFixed(4)}`);
  console.log(`  Sign symbols on the opposite hand ${result.oppositeSymbols}/${Object.keys(symbolCodes).length}`);
  return result;
};

if (process.argv[2]) report('Previous design', parseVial(await readFile(process.argv[2], 'utf8')));
const result = report('Superwork', file);
// N/M switch tabs only on SpaceFn. Sign and the right-hand pads keep their own actions.
assert.deepEqual([0, ...activeLayers].map((n) => ['N', 'M'].map((key) => resolvesTo(file.layout, [n], key))), [
  ['KC_N', 'KC_M'],
  [expectedSpaceFn.N, expectedSpaceFn.M],
  ['LSFT(KC_COMMA)', 'LSFT(KC_1)'],
  ['KC_N', 'KC_F1'],
  ['KC_DELETE', 'KC_KP_1'],
  ['KC_N', 'KC_BTN4'],
]);
assert.ok(has(file.layout, 1, { LShift: transparent, RShift: transparent }));
assert.deepEqual(file.layout.slice(0, 6).map((_, n) => ['F', 'V', '8'].map((key) => codeAt(file.layout, n, key))), [
  ['LT3(KC_F)', 'KC_V', 'KC_8'],
  ['KC_BSPACE', 'LSFT(KC_INSERT)', 'KC_VOLU'],
  ['KC_MINUS', 'LSFT(KC_MINUS)', 'LSFT(KC_EQUAL)'],
  ['KC_F', transparent, 'KC_F11'],
  ['KC_F', transparent, 'KC_KP_SLASH'],
  ['KC_F', transparent, transparent],
]);
console.log(`Sign comparison: ${optimum.tested} explored, ${optimum.eligible} eligible, lowest sample cost ${optimum.reachCost.toFixed(4)}`);
const pads = padColumns();
console.log(`Right pad: collision-free starts ${pads.map((i) => i + 1)} of 4`);
assert.deepEqual(pads, [1]);
assert.equal(optimum.tested, 24);
assert.ok(has(file.layout, 2, { ...fixedSignBindings(), '7': 'LSFT(KC_SCOLON)', '8': 'LSFT(KC_EQUAL)', '9': 'KC_BSLASH',
  O: 'KC_EQUAL', "'": 'KC_DELETE', R2: transparent, LShift: transparent, RShift: transparent }));
assert.equal(resolvesTo(file.layout, [2], 'R2'), 'KC_RALT');
assert.equal(codeAt(file.layout, 4, 'R2'), 'KC_KP_0');
assert.equal(result.signAnchors, 8);
assert.equal(result.bracketCount, 4);
assert.equal(result.operatorCount, 7);
assert.equal(result.oppositeSymbols, 23);
assert.equal(Object.keys(result.routes).length, Object.keys(symbolCodes).length);
for (const [glyph, routes] of Object.entries(result.routes)) {
  const direct = routes.filter(({ shift }) => !shift);
  assert.equal(direct.length, '|~'.includes(glyph) ? 0 : 1, `Sign direct bindings for ${glyph}`);
}
for (const [glyph, key] of Object.entries({ '+': 'O', '_': 'F', '|': '9', '~': '\\', '{': 'Y', '}': 'P' })) {
  assert.ok(result.routes[glyph]?.some((route) => route.key === key && route.shift), `Sign Shift+${key} must produce ${glyph}`);
}
assert.deepEqual([result.accessPoints, result.learningPoints, result.thumbPoints, result.padPoints,
  result.superworkPoints, result.vialPoints], [20, 14, 12, 16, 8, 8]);
assert.ok(result.onlyHold);

const { layout } = file;
const diagram = await readFile(new URL('../assets/silakka54-superwork.svg', import.meta.url), 'utf8');
const diagramCodes = new Map([...diagram.matchAll(
  /<g id="layer-(\d+)-r(\d+)-c(\d+)"[^>]*><title>[^<]* · ([^<]+)<\/title>/g,
)].map(([, layer, row, col, code]) => [`${layer},${row},${col}`, code]));
assert.equal(diagramCodes.size, 6 * physical.size);
for (const [layer, matrix] of layout.slice(0, 6).entries()) {
  for (const [row, col] of physical.values()) {
    assert.equal(diagramCodes.get(`${layer},${row},${col}`), matrix[row][col], `SVG ${layer}/${row}/${col}`);
  }
}
// Check visible keycaps as well as the codes in the SVG tooltips.
const shiftHints = { O: '+', F: '_', '9': '|', '\\': '~' };
const symbolsByCode = new Map(Object.entries(symbolCodes).map(([glyph, code]) => [code, glyph]));
const xmlGlyph = (glyph) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[glyph] ?? glyph;
for (const [key, [row, col]] of physical) {
  const group = diagram.match(new RegExp(`<g id="layer-2-r${row}-c${col}"[^>]*>.*?</g>`, 's'))[0];
  const glyph = symbolsByCode.get(codeAt(layout, 2, key));
  assert.equal(group.includes('class="sym"'), Boolean(glyph), `Sign color at ${key}`);
  const digit = digitSymbols.indexOf(glyph) + 1;
  const digits = [...group.matchAll(/<text class="sign-digit"[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(digits, digit ? [String(digit)] : [], `Digit reference at ${key}`);
  if (!glyph) continue;
  const legends = [...group.matchAll(/<text class="legend"[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  const expected = [xmlGlyph(glyph)];
  if (shiftHints[key]) expected.push(`Shift ${shiftHints[key]}`);
  assert.deepEqual(legends, expected, `Sign label at ${key}`);
}
for (const [key, label, shortcut] of [
  ['N', '이전 탭', 'Ctrl+Shift+Tab'],
  ['M', '다음 탭', 'Ctrl+Tab'],
]) {
  const [row, col] = physical.get(key);
  const id = `layer-1-r${row}-c${col}`;
  const group = diagram.match(new RegExp(`<g id="${id}"[^>]*>.*?</g>`, 's'))?.[0];
  assert.ok(group?.includes('class="nav"'), `SpaceFn+${key} must be marked as navigation`);
  assert.ok(group.includes(`>${label}</text>`) && group.includes(`(${shortcut})`), `SVG SpaceFn+${key}`);
}
assert.ok(has(layout, 0, { A: 'LT5(KC_A)', S: 'LT2(KC_S)', D: 'LT4(KC_D)', F: 'LT3(KC_F)',
  L1: 'LT1(KC_SPACE)', R3: 'KC_RCTRL', G: 'KC_G', Tab: 'KC_TAB' }));
assert.equal(holdPaths(layout).length, 5);
for (const n of activeLayers) {
  assert.ok(isolatedLayer(layout, n), `Layer ${n} must have no direct or inherited hold selectors`);
}
assert.ok(has(layout, 0, { '6': 'KC_6', '7': 'KC_7' }));
assert.ok(has(layout, 4, { '6': 'KC_NUMLOCK', '7': 'KC_EQUAL', P: 'KC_KP_PLUS', ';': 'KC_KP_PLUS' }));
const mouseCodes = new Set(Object.values(mouseByKeypad));
for (const key of physical.keys()) {
  const pad = codeAt(layout, 4, key);
  const mouse = codeAt(layout, 5, key);
  if (Object.hasOwn(mouseByKeypad, pad)) {
    assert.equal(mouse, mouseByKeypad[pad], key);
  } else {
    assert.ok(!mouseCodes.has(mouse), key);
  }
}
assert.ok(has(layout, 1, { A: 'KC_LALT', S: 'KC_SPACE', D: 'KC_DELETE',
  F: 'KC_BSPACE', G: 'M0', Tab: 'KC_APPLICATION', R3: 'KC_RCTRL' }));
assert.equal(resolvesTo(layout, [5], 'P'), 'KC_BTN2');
assert.equal(resolvesTo(layout, [5], 'J'), 'KC_MS_L');
assert.equal(resolvesTo(layout, [4], 'J'), 'KC_KP_4');
assert.equal(resolvesTo(layout, [], 'J'), 'KC_J');
assert.equal(resolvesTo(layout, [3], 'K'), 'KC_F5');
assert.equal(resolvesTo(layout, [4], 'K'), 'KC_KP_5');
for (const n of activeLayers.slice(1)) {
  assert.ok(has(layout, n, { A: 'KC_A', S: 'KC_S', D: 'KC_D', F: n === 2 ? 'KC_MINUS' : 'KC_F', L1: 'KC_SPACE' }));
  for (const [key, code] of Object.entries({
    Esc: 'KC_ESCAPE', Tab: 'KC_TAB', Backspace: 'KC_BSPACE', L3: 'KC_LGUI', L2: 'KC_LALT', R1: 'KC_ENTER', R3: 'KC_RCTRL',
  })) {
    assert.equal(resolvesTo(layout, [n], key), code);
  }
}
