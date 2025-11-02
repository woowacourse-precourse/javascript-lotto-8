const LOTTO_RULE = Object.freeze({
  PRICE: 1000,
  COUNT: 6,
  MIN_NUMBER: 1,
  MAX_NUMBER: 45,
  BONUS_COUNT: 1,
});

const RANKING = Object.freeze({
  FIRST: { match: 6, bonus: false, prize: 2_000_000_000, text: '6개 일치 (2,000,000,000원)' },
  SECOND: { match: 5, bonus: true, prize: 30_000_000, text: '5개 일치, 보너스 볼 일치 (30,000,000원)' },
  THIRD: { match: 5, bonus: false, prize: 1_500_000, text: '5개 일치 (1,500,000원)' },
  FOURTH: { match: 4, bonus: false, prize: 50_000, text: '4개 일치 (50,000원)' },
  FIFTH: { match: 3, bonus: false, prize: 5_000, text: '3개 일치 (5,000원)' },
  NONE: { match: 0, bonus: false, prize: 0, text: '' },
});

const ERROR_MESSAGE = Object.freeze({
  PREFIX: '[ERROR]',
  INVALID_PURCHASE_AMOUNT: '구입 금액은 1,000원 단위여야 하며, 1,000원 이상이어야 합니다.',
  INVALID_LOTTO_COUNT: '로또 번호는 6개여야 합니다.',
  DUPLICATE_NUMBERS: '로또 번호는 중복될 수 없습니다.',
  INVALID_NUMBER_RANGE: `로또 번호는 ${LOTTO_RULE.MIN_NUMBER}부터 ${LOTTO_RULE.MAX_NUMBER} 사이의 숫자여야 합니다.`,
  WINNING_AND_BONUS_DUPLICATE: '보너스 번호는 당첨 번호와 중복될 수 없습니다.',
  INVALID_INPUT_TYPE: '입력은 숫자여야 합니다.',
});

const WINNING_CRITERIA = Object.freeze([
  RANKING.FIRST,
  RANKING.SECOND,
  RANKING.THIRD,
  RANKING.FOURTH,
  RANKING.FIFTH,
]);

export { LOTTO_RULE, RANKING, ERROR_MESSAGE, WINNING_CRITERIA };