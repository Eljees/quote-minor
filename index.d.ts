export type Item = {quantity: number, unitMinor: number, discountBps?: number, taxBps?: number}
export type Amounts = {gross: number, discount: number, net: number, tax: number, total: number}
export function quote(items: readonly Item[]): {lines: Amounts[], totals: Amounts}
