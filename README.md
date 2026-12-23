# Quote Minor

Calculate itemized quotes in integer minor units. Each line shows the discount, net amount, tax and final amount so you can reconcile the total. No dependencies or network calls.

## Try it

[View on npm](https://www.npmjs.com/package/@harunrehman91/quote-minor) · [Download the offline calculator](https://github.com/harun-rehman/quote-minor/raw/refs/heads/main/calculator.html) · [Open tasks](https://github.com/harun-rehman/quote-minor/issues)
 
```sh
npm install @harunrehman91/quote-minor
```

Run each example separately in an ES module. The calculator opens locally in a browser and sends no input anywhere.

```js
import { quote } from '@harunrehman91/quote-minor'

const result = quote([
  { quantity: 2, unitMinor: 1250, discountBps: 1000, taxBps: 500 },
  { quantity: 1, unitMinor: 300 }
])
console.log(result.totals)
// { gross: 2800, discount: 250, net: 2550, tax: 113, total: 2663 }
```

On the first line the 10% discount leaves 2250. The 5% charge is 112.5, rounded to 113. The second line adds 300. All prices are fictional.

### Why splitting a line can change the total

```js
import { quote } from '@harunrehman91/quote-minor'

const oneUnit = { quantity: 1, unitMinor: 1, taxBps: 5000 }
const together = quote([{ ...oneUnit, quantity: 2 }]).totals
const separate = quote([oneUnit, oneUnit]).totals
console.log(together.total, separate.total) // 3 4
```

In this fictional example both quotes have a gross amount of 2 minor units. On one line, the tax is 50% of 2, exactly 1, giving a total of 3. On two lines, each line's tax is 0.5 and rounds up to 1 before the lines are added. The rounded taxes sum to 2, giving a total of 4.

## Calculation contract

Use one currency per call. Supply positive whole quantities and nonnegative prices in the smallest currency unit. Both optional rates default to zero and accept 0 through 10000 basis points (100 per percentage point). Each line rounds its discount half up, subtracts it, then rounds tax on the remainder half up. Totals sum those rounded lines. The lines array preserves input order.

Inputs and outputs are safe JavaScript integers. Intermediate products use BigInt. Invalid values, an empty list or overflow throw. Only the documented fields are read. Choose applicable rates and check your rounding requirements separately. No jurisdiction rules, currency conversion or inclusive taxes are built in.

## Development

Use Node.js 22 or newer. Run `node --test` from the repository root. No install step is required. To report a bug, include a minimal fictional input and expected output. For pull requests, include a regression test and explain any change to existing results. Keep private records and credentials out of examples.

### Contribute

[Find a beginner task](https://github.com/harun-rehman/quote-minor/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [report an issue](https://github.com/harun-rehman/quote-minor/issues/new). Include your runtime version, the smallest fictional example that reproduces the problem, the expected calculation and the actual output. For a documentation change, run the example before submitting. Use local imports from `./index.js` in repository tests.

The offline calculator embeds a copy of index.js from v0.1.0 and runs without a server. If changing the library, keep that copy in sync and test the example in your browser.

MIT licensed. See LICENSE.
