export const LOTTO_PRICE = 1000;
export const LOTTO_NUMBER_COUNT = 6;
export const LOTTO_MIN_NUMBER = 1;
export const LOTTO_MAX_NUMBER = 45;

// 등수
export const RANK = Object.freeze({
  FIRST: 1,
  SECOND: 2,
  THIRD: 3,
  FOURTH: 4,
  FIFTH: 5,
});

// 등수별 상금
export const PRIZE_MONEY = Object.freeze({
  [RANK.FIRST]: 2_000_000_000,
  [RANK.SECOND]: 30_000_000,
  [RANK.THIRD]: 1_500_000,
  [RANK.FOURTH]: 50_000,
  [RANK.FIFTH]: 5_000,
});

// 등수별 설명
export const RANK_DESCRIPTION = Object.freeze({
  [RANK.FIRST]: '6개 일치',
  [RANK.SECOND]: '5개 일치, 보너스 볼 일치',
  [RANK.THIRD]: '5개 일치',
  [RANK.FOURTH]: '4개 일치',
  [RANK.FIFTH]: '3개 일치',
});
