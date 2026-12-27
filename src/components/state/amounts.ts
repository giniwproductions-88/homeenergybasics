// The arithmetic on the rebate sheet, kept apart from the page so it can be
// tested on its own. Only amounts paid by the ton are ever multiplied.

export const isPerTon = (amount: string): boolean => /\ba ton\b/.test(amount)

export const isMoney = (text: string): boolean => /\$\d/.test(text)

const DOLLARS = /\$([\d,]+(?:\.\d+)?)/g

const toNumber = (digits: string): number => Number(digits.replace(/,/g, ''))

/** Whole dollars, rounded down, so we never show more than the program pays. */
const toDollars = (value: number): string => '$' + Math.floor(value).toLocaleString('en-US')

/** "$300 a ton" and 3 becomes "$900". Words such as "up to" stay where they are. */
export function forSize(amount: string, tons: number): string {
  return amount
    .replace(DOLLARS, (_, digits: string) => toDollars(toNumber(digits) * tons))
    .replace(/ a ton\b/g, '')
}

/** The lowest and highest of several rates, for when the visitor can't pick one yet. */
export function rangeForSize(rates: string[], tons: number): string {
  const values = rates.flatMap((rate) =>
    Array.from(rate.matchAll(DOLLARS), (match) => toNumber(match[1]) * tons)
  )
  return `${toDollars(Math.min(...values))} to ${toDollars(Math.max(...values))}`
}
