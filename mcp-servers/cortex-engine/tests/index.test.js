const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const IndexEngine = require('../src/index');

function makeTempProject(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cortex-index-'));
  for (const [relPath, content] of Object.entries(files)) {
    const absPath = path.join(root, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content);
  }
  return root;
}

async function withEngine(root, config, fn) {
  const engine = new IndexEngine(root, config);
  await engine.ready();
  try {
    return await fn(engine);
  } finally {
    await engine.close();
  }
}

test('findText and findReferences work after restart with unchanged files', async () => {
  const root = makeTempProject({
    'lib/util.js': "export const TARGET = 42;\nexport function useTarget() { return TARGET; }\n",
    'lib/other.js': "import { TARGET } from './util.js';\nexport const copy = TARGET;\n",
  });
  const dbPath = '.cortex/index.db';

  await withEngine(root, { dbPath }, async (engine1) => {
    assert.ok(engine1.findText('TARGET').length >= 2);
    assert.ok(engine1.findReferences('TARGET').length >= 2);
  });

  // Simulate MCP restart: same DB on disk, fresh in-memory cache
  const engine2 = new IndexEngine(root, { dbPath });
  assert.equal(engine2._contentCache.size, 0, 'cache starts empty after restart');
  await engine2.ready();
  try {
    assert.ok(engine2.store.getFile('lib/util.js'), 'DB index survives restart');
    assert.ok(engine2._contentCache.size > 0, 'unchanged files repopulate cache on startup');

    const textResults = engine2.findText('TARGET');
    const refResults = engine2.findReferences('TARGET');

    assert.ok(textResults.length >= 2, 'findText should search restarted cache');
    assert.ok(refResults.length >= 2, 'findReferences should search restarted cache');
  } finally {
    await engine2.close();
  }
});

test('findReferences treats identifier as literal, not regex', async () => {
  const root = makeTempProject({
    'sample.js': 'const items$count = 1;\nfunction useItems$count() { return items$count; }\n',
  });

  await withEngine(root, { dbPath: ':memory:' }, async (engine) => {
    const start = Date.now();
    const results = engine.findReferences('items$count');
    const elapsed = Date.now() - start;

    assert.ok(elapsed < 500, 'findReferences should not hang on regex-like identifier');
    assert.equal(results.length, 2);
  });
});

test('findText rejects unsafe or invalid regex patterns', async () => {
  const root = makeTempProject({
    'sample.js': 'const aaa = "aaaaaaaaaaaaaaaaaaaaaa";\n',
  });

  await withEngine(root, { dbPath: ':memory:' }, async (engine) => {
    assert.deepEqual(engine.findText(''), []);
    assert.deepEqual(engine.findText('invalid[regex'), []);
    assert.deepEqual(engine.findText('(a+)+'), []);
    assert.deepEqual(engine.findText('a'.repeat(300)), []);

    const results = engine.findText('aaa');
    assert.ok(results.length >= 1);
  });
});

test('_contentCache is LRU capped', async () => {
  const root = makeTempProject({
    'a.js': 'export const A = 1;\n',
    'b.js': 'export const B = 2;\n',
    'c.js': 'export const C = 3;\n',
    'd.js': 'export const D = 4;\n',
  });

  await withEngine(root, { dbPath: ':memory:', contentCacheMaxSize: 2 }, async (engine) => {
    assert.ok(engine._contentCache.size <= 2);

    // Touch an older entry so it stays hot while indexing a new file
    engine._setCacheContent('a.js', engine._contentCache.get('a.js') || 'export const A = 1;\n');
    engine._setCacheContent('fresh.js', 'export const FRESH = 99;\n');

    assert.ok(engine._contentCache.size <= 2);
    assert.ok(!engine._contentCache.has('b.js') || !engine._contentCache.has('c.js'));
    assert.ok(engine._contentCache.has('a.js'));
    assert.ok(engine._contentCache.has('fresh.js'));
  });
});
