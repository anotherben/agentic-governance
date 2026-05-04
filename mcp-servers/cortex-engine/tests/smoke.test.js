const test = require('node:test');
const assert = require('node:assert/strict');

const Parser = require('../src/parser');
const pkg = require('../package.json');

test('parser detects JavaScript symbols and imports', () => {
  const parser = new Parser();
  const result = parser.parse('sample.js', `
    import fs from 'node:fs';
    export function buildThing(input) {
      return input + 1;
    }
  `);

  assert.equal(pkg.name, 'cortex-engine');
  assert.ok(result.symbols.some((symbol) => symbol.name === 'buildThing'));
  assert.ok(result.imports.some((entry) => /node:fs/.test(entry.source || entry.name || '')));
});
