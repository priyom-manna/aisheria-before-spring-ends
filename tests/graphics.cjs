// Run from any directory with Node.js. Exercise the actual game toggle without a GPU.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const source = html.match(/var detailed=true\s+function quality\(\)\{[\s\S]*?\n\}/);
assert.ok(source, 'Graphics function not found');
const counts = [340, 341, 454, 555, 850, 962, 2123, 3396];
const meshes = counts.map(count => ({count, isInstancedMesh: true, userData: {}}));
const context = vm.createContext({
  R: {shadowMap: {}, setPixelRatio(n) {this.ratio = n}, setSize() {}},
  sun: {}, S: {traverse(fn) {meshes.forEach(fn)}},
  innerWidth: 960, innerHeight: 540, devicePixelRatio: 3, closeBox() {}
});
vm.runInContext(source[0], context);
for (let i = 0; i < 6; i++) {
  context.quality();
  const high = i % 2 === 1;
  assert.equal(context.detailed, high);
  assert.equal(context.R.shadowMap.enabled, high);
  assert.equal(context.sun.castShadow, high);
  assert.equal(context.R.ratio, high ? 1.25 : 0.82);
  assert.deepEqual(meshes.map(o => o.count), counts.map(n =>
    high || n <= 340 ? n : Math.floor(n * 0.36)));
}
console.log('Three Light and High cycles passed.');
