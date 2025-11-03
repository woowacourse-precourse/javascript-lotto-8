export const LOTTO = Object.freeze({
  PRICE: 1000,
  MIN_NUMBER: 1,
  MAX_NUMBER: 45,
  NUMBERS_PER_TICKET: 6,
});

export const PRIZE = Object.freeze({
  FIRST: { MATCH: 6, AMOUNT: 2000000000, LABEL: '6개 일치 (2,000,000,000원)' },
  SECOND: {
    MATCH: 5,
    BONUS: true,
    AMOUNT: 30000000,
    LABEL: '5개 일치, 보너스 볼 일치 (30,000,000원)',
  },
  THIRD: { MATCH: 5, AMOUNT: 1500000, LABEL: '5개 일치 (1,500,000원)' },
  FOURTH: { MATCH: 4, AMOUNT: 50000, LABEL: '4개 일치 (50,000원)' },
  FIFTH: { MATCH: 3, AMOUNT: 5000, LABEL: '3개 일치 (5,000원)' },
});

export default { LOTTO, PRIZE };
