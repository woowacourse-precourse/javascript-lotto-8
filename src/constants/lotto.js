export const LOTTO = Object.freeze({
  PRICE: 1000,
  MIN_NUMBER: 1,
  MAX_NUMBER: 45,
  NUMBERS_PER_TICKET: 6,
});

export const PRIZE = Object.freeze({
  FIRST: { MATCH: 6, AMOUNT: 2000000000 },
  SECOND: { MATCH: 5, BONUS: true, AMOUNT: 30000000 },
  THIRD: { MATCH: 5, AMOUNT: 1500000 },
  FOURTH: { MATCH: 4, AMOUNT: 50000 },
  FIFTH: { MATCH: 3, AMOUNT: 5000 },
});

export default { LOTTO, PRIZE };
