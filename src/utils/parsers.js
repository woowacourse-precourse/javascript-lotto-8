export function parseCommaSeparatedNumbers(input) {
  return input.split(',').map((n) => Number(n.trim()));
}

export function parseNumber(input) {
  return Number(input.trim());
}
