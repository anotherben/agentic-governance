#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

const TEXT_EXTENSIONS = new Set([
  '.cjs',
  '.js',
  '.json',
  '.md',
  '.py',
  '.toml',
  '.txt',
  '.yaml',
  '.yml',
]);

const DEFAULT_IGNORES = new Set([
  '.git',
  '.cortex',
  '.remember',
  'node_modules',
]);

const BANNED_PATTERNS = [
  { name: 'absolute-user-path', pattern: /\/Users\/[A-Za-z0-9._-]+/ },
  { name: 'legacy-project-specific-name', pattern: new RegExp(`\\b${['help', 'desk'].join('')}\\b`, 'i') },
  { name: 'local-person-name', pattern: new RegExp(`\\b${['b', 'en'].join('')}\\b`, 'i') },
  { name: 'repo-owner-name', pattern: /\banotherben\b/i },
  { name: 'local-vault-name', pattern: new RegExp(['Product', 'Ideas'].join(' '), 'i') },
  { name: 'github-token-assignment', pattern: /(GITHUB_TOKEN|OPENAI_API_KEY|API_KEY|CLIENT_SECRET|PASSWORD)\s*=\s*['"][^'"]+['"]/i },
  { name: 'private-key-block', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (DEFAULT_IGNORES.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function isTextFile(filePath) {
  if (path.basename(filePath) === 'package-lock.json') return false;
  return TEXT_EXTENSIONS.has(path.extname(filePath));
}

function validatePublicRelease({ rootDir = root } = {}) {
  const scanRoot = path.resolve(rootDir);
  const files = walk(scanRoot).filter(isTextFile);
  const findings = [];

  for (const filePath of files) {
    const relativePath = path.relative(scanRoot, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const check of BANNED_PATTERNS) {
        if (check.pattern.test(line)) {
          findings.push({
            check: check.name,
            path: relativePath,
            line: index + 1,
            excerpt: line.trim().slice(0, 180),
          });
        }
      }
    });
  }

  return {
    ok: findings.length === 0,
    checkedFiles: files.length,
    findings,
  };
}

if (require.main === module) {
  const result = validatePublicRelease();
  if (!result.ok) {
    console.error('Public release validation failed.');
    for (const finding of result.findings) {
      console.error(`- ${finding.check}: ${finding.path}:${finding.line} ${finding.excerpt}`);
    }
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, checkedFiles: result.checkedFiles }, null, 2));
}

module.exports = {
  BANNED_PATTERNS,
  validatePublicRelease,
};
