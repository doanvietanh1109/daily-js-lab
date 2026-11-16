const test = require('node:test');
const assert = require('node:assert/strict');
const { unique, chunk, frequency, twoSum } = require('../src/array-utils');

test('unique removes duplicates while keeping order', () => {
  assert.deepEqual(unique([3, 1, 3, 2, 1]), [3, 1, 2]);
});

test('unique supports empty arrays', () => {
  assert.deepEqual(unique([]), []);
});

test('chunk splits an array into smaller parts', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('chunk rejects invalid sizes', () => {
  assert.throws(() => chunk([1, 2], 0), RangeError);
  assert.throws(() => chunk([1, 2], 1.5), RangeError);
});

test('frequency counts repetitions', () => {
  assert.deepEqual([...frequency(['a', 'b', 'a'])], [['a', 2], ['b', 1]]);
});

test('twoSum finds matching indices', () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
});

test('twoSum returns null if there is no solution', () => {
  assert.equal(twoSum([1, 2], 8), null);
});
