import test from 'node:test'
import assert from 'node:assert/strict'
import {quote} from './index.js'
const item = {quantity:2,unitMinor:1250,discountBps:1000,taxBps:500}
test('discount before tax', () => assert.deepEqual(quote([item]).totals,
  {gross:2500,discount:250,net:2250,tax:113,total:2363}))
test('round per line', () => {
  const half = {quantity:1,unitMinor:1,taxBps:5000}
  assert.equal(quote([half,half]).totals.total,4)
})
test('free line', () => assert.equal(quote([{...item,discountBps:10000}]).totals.total,0))
test('large intermediate', () => assert.equal(quote([{quantity:1,unitMinor:Number.MAX_SAFE_INTEGER,discountBps:5000}]).totals.net,4503599627370495))
test('sum overflow', () => assert.throws(() => quote([{quantity:1,unitMinor:Number.MAX_SAFE_INTEGER},item])))
test('empty', () => assert.throws(() => quote([])))
for (const invalid of [{quantity:0},{unitMinor:1.1},{unitMinor:-1},{discountBps:10001},{taxBps:'5'}])
  test('reject '+JSON.stringify(invalid), () => assert.throws(() => quote([{...item,...invalid}])))
