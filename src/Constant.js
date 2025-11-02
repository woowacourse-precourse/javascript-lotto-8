export const LOTTO_RULES = Object.freeze({
  PRICE: 1000,
  MIN_NUMBER: 1,
  MAX_NUMBER: 45,
  NUMBERS_COUNT: 6,
});

export const ERROR_MESSAGE = Object.freeze({
  // 공통 에러
  NOT_A_NUMBER: '[ERROR] 유효한 숫자를 입력해야 합니다.',
  INVALID_NUMBER_RANGE: `[ERROR] 로또 번호는 ${LOTTO_RULES.MIN_NUMBER}부터 ${LOTTO_RULES.MAX_NUMBER} 사이의 숫자여야 합니다.`,

  // 구입 금액 입력 에러
  INVALID_PURCHASE_UNIT: `[ERROR] 구입 금액은 ${LOTTO_RULES.PRICE}원 단위여야 합니다.`,
  INVALID_PURCHASE_AMOUNT: `[ERROR] 구입 금액은 ${LOTTO_RULES.PRICE}원 이상이어야 합니다.`,

  // 당첨 번호 입력 에러
  INVALID_WINNING_NUMBER_COUNT: `[ERROR] 당첨 번호는 ${LOTTO_RULES.NUMBERS_COUNT}개여야 합니다.`,
  DUPLICATE_WINNING_NUMBERS: '[ERROR] 당첨 번호에 중복된 숫자가 있습니다.',

  // 보너스 번호 입력 에러
  DUPLICATE_BONUS_NUMBER: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
});

export const INPUT_QUERY = Object.freeze({
  PURCHASE_AMOUNT: '구입금액을 입력해 주세요.\n',
  WINNING_NUMBERS: '당첨 번호를 입력해 주세요.\n',
  BONUS_NUMBER: '보너스 번호를 입력해 주세요.\n',
});

export const OUTPUT_MESSAGE = Object.freeze({
  PURCHASE_COUNT: (count) => `\n${count}개를 구매했습니다.`,
  STATISTICS_HEADER: '\n당첨 통계\n---',
  STATISTICS_BODY: (matchCount, prize, count) =>
    `${matchCount}개 일치 (${prize.toLocaleString()}원) - ${count}개`,
  STATISTICS_BODY_BONUS: (prize, count) =>
    `5개 일치, 보너스 볼 일치 (${prize.toLocaleString()}원) - ${count}개`,
  TOTAL_RETURN: (rate) => `총 수익률은 ${rate}%입니다.`,
});

export const PRIZE_MONEY = Object.freeze(
  new Map([
    [3, 5000],
    [4, 50000],
    [5, 1500000],
    [6, 2000000000],
    ['BONUS', 30000000],
  ])
);

