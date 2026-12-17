const test = require('node:test');
const assert = require('node:assert');
const { withGst } = require('../src/price');

test('adds 18% GST to the Professional plan price', () => {
  assert.strictEqual(withGst(1999), 2359);
});
test('adds 18% GST to the Enterprise plan price', () => {
  assert.strictEqual(withGst(3499), 4129);
});
test('rejects a negative price', () => {
  assert.throws(() => withGst(-1));
});
