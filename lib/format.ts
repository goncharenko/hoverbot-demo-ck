export function money(n: number) {
  return `SGD ${Number.isInteger(n) ? n : n.toFixed(2)}`
}
