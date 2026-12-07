const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('the landing page identifies its canonical host without loading remote assets or scripts', () => {
  assert.equal(fs.readFileSync(path.join(root, 'CNAME'), 'utf8').trim(), 'ledgerboard.app');
  assert.match(html, /<link rel="canonical" href="https:\/\/ledgerboard\.app\/">/);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.match(html, /<h1>LedgerBoard<\/h1>/);
  assert.match(html, /web application is coming soon/);
  assert.doesNotMatch(html, /<script\b|<iframe\b|<img\b|<link[^>]+rel="stylesheet"|url\s*\(/i);
  assert.doesNotMatch(html, /http:\/\//i);
  assert.ok(fs.existsSync(path.join(root, '.nojekyll')));
});
