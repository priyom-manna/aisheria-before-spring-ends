// Offline checks for the standalone release. Run with Node.js, no npm install.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 3, 'Expected engine, game and startup scripts');
scripts.forEach(([, code], i) => new vm.Script(code, { filename: 'script-' + i }));
assert.match(html, /The MIT License\s+Copyright © 2010-2023 three\.js authors/);
assert.doesNotMatch(html, /<(?:script|img|link)\b[^>]*(?:src|href)=["']?https?:/i);
console.log('Script syntax and bundled license checks passed.');

// Verify the illustrated path and each incorrect choice independently.
const pages = new Map();
for (const [, id, body] of html.matchAll(/id="read(\d+)"([\s\S]*?)(?=<input hidden|<\/section>)/g)) {
  assert.ok(!pages.has(+id), 'Duplicate page ' + id);
  assert.ok(html.includes('name="story" id="go' + id + '"'));
  pages.set(+id, [...body.matchAll(/<label[^>]*for="go(\d+)">([^<]+)/g)]
    .map(([, to, label]) => ({ to: +to, label: label.trim() })));
}
assert.equal(pages.size, 26);
const answers = new Map([[2,'2'], [5,'1'], [8,'18th'], [11,'Right'],
  [14,'Window'], [17,'8'], [20,'Ring them together']]);
const visited = new Set();
let current = 0;
do {
  assert.ok(!visited.has(current), 'Unexpected cycle at ' + current);
  visited.add(current);
  const choices = pages.get(current);
  assert.ok(choices, 'Missing page ' + current);
  if (answers.has(current)) {
    assert.equal(choices.length, 2);
    const correct = choices.find(c => c.label === answers.get(current));
    assert.ok(correct, 'Missing answer on page ' + current);
    const retry = choices.find(c => c !== correct).to;
    assert.deepEqual(pages.get(retry), [{ to: current, label: 'Try again' }]);
    visited.add(retry);
    current = correct.to;
  } else {
    assert.equal(choices.length, 1);
    current = choices[0].to;
  }
} while (current !== 0);
assert.equal(visited.size, 26);
assert.equal(pages.get(25)[0].to, 0);
console.log('All 26 illustrated screens, seven retries and restart passed.');

const images = [...html.matchAll(/data:image\/[^;]+;base64,([A-Za-z0-9+/=]+)/g)];
assert.equal(images.length, 9);
for (const [, encoded] of images) {
  const bytes = Buffer.from(encoded, 'base64');
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length);
}
const clips = JSON.parse(scripts[1][1].match(/const AUDIO_ASSETS=(\{[^;]+\});/)[1]);
assert.deepEqual(Object.keys(clips).sort(), ['music','spirit','wind']);
for (const data of Object.values(clips)) {
  const bytes = Buffer.from(data, 'base64');
  assert.ok(bytes.length > 1000 && bytes.toString('ascii', 0, 3) === 'ID3');
}
console.log('Nine WebP containers and three embedded audio headers passed.');
require('./graphics.cjs');
