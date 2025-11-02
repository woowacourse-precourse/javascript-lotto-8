export const LOTTO = Object.freeze({
  MIN: 1,
  MAX: 45,
  COUNT: 6,
  PRICE: 1000,
});

export const PRIZE = Object.freeze({
  FIRST: 2_000_000_000,
  SECOND: 30_000_000,
  THIRD: 1_500_000,
  FOURTH: 50_000,
  FIFTH: 5_000,
});

export const ERROR = Object.freeze({
  NUM_COUNT: '[ERROR] 로또 번호는 6개여야 합니다.',
  RANGE: '[ERROR] 로또 번호는 1~45 사이의 숫자여야 합니다.',
  DUPLICATE: '[ERROR] 중복된 번호입니다.',
  AMOUNT: '[ERROR] 구입 금액은 1000원 단위여야 합니다.',
  BONUS_DUP: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
  EMPTY_INPUT: '[ERROR] 입력 값이 비어있습니다.'
});
