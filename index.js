function integer(value, min, max = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new RangeError('Integer outside supported range')
  return BigInt(value)
}

// Round nonnegative fractions to the nearest minor unit, ties upward.
function portion(amount, bps) {
  return (amount * integer(bps, 0, 10000) + 5000n) / 10000n
}

function numbers(row) {
  return Object.fromEntries(Object.entries(row).map(([key, value]) => {
    if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError('Amount exceeds safe integer range')
    return [key, Number(value)]
  }))
}

export function quote(items) {
  if (!Array.isArray(items) || !items.length) throw new TypeError('Expected a nonempty array')
  const sums = {gross: 0n, discount: 0n, net: 0n, tax: 0n, total: 0n}
  const lines = Array.from(items, ({quantity, unitMinor, discountBps = 0, taxBps = 0}) => {
    const gross = integer(quantity, 1) * integer(unitMinor, 0)
    const discount = portion(gross, discountBps)
    const net = gross - discount
    const tax = portion(net, taxBps)
    const row = {gross, discount, net, tax, total: net + tax}
    for (const key of Object.keys(sums)) sums[key] += row[key]
    return numbers(row)
  })
  return {lines, totals: numbers(sums)}
}
