# Quote Minor

Calculate itemized quotes in integer minor units. Each line shows the discount, net amount, tax and final amount so you can reconcile the total. No dependencies or network calls.

## Try it

Clone the repository and run this example in a module next to index.js.

```js
import { quote } from './index.js'

const result = quote([
  { quantity: 2, unitMinor: 1250, discountBps: 1000, taxBps: 500 },
  { quantity: 1, unitMinor: 300 }
])
console.log(result.totals)
// { gross: 2800, discount: 250, net: 2550, tax: 113, total: 2663 }
```

On the first line the 10% discount leaves 2250. The 5% charge is 112.5, rounded to 113. The second line adds 300. All prices are fictional.

## Calculation contract

Use one currency per call. Supply positive whole quantities and nonnegative prices in the smallest currency unit. Both optional rates default to zero and accept 0 through 10000 basis points (100 per percentage point). Each line rounds its discount half up, subtracts it, then rounds tax on the remainder half up. Totals sum those rounded lines. The lines array preserves input order.

Inputs and outputs are safe JavaScript integers. Intermediate products use BigInt. Invalid values, an empty list or overflow throw. Only the documented fields are read. Choose applicable rates and check your rounding requirements separately. No jurisdiction rules, currency conversion or inclusive taxes are built in.

## A first contribution

Add a tested example comparing one line of quantity two with two single units where per-line rounding changes the total.

## Use in another project

Run `npm install github:harun-rehman/quote-minor` and replace the local import path with `@harun-rehman/quote-minor`. ES modules and TypeScript declarations are included.

## Development

Use Node.js 22 or newer. Run `node --test` from the repository root. No install step is required. To report a bug, include a minimal fictional input and expected output. For pull requests, include a regression test and explain any change to existing results. Keep private records and credentials out of examples.

MIT licensed. See LICENSE.
