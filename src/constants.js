export const LOTTO_PRICE = 1000;
export const MIN_LOTTO_NUMBER = 1;
export const MAX_LOTTO_NUMBER = 45;
export const LOTTO_NUMBER_COUNT = 6;

export const RANK = {
  FIFTH: 0,
  FOURTH: 1,
  THIRD: 2,
  SECOND: 3,
  FIRST: 4,
};

export const PRIZE_MONEY = {
  [RANK.FIFTH]: 5000,
  [RANK.FOURTH]: 50000,
  [RANK.THIRD]: 1500000,
  [RANK.SECOND]: 30000000,
  [RANK.FIRST]: 2000000000,
};

export const WINNING_MESSAGE = [
  `3개 일치 (${PRIZE_MONEY[RANK.FIFTH].toLocaleString()}원) - `,
  `4개 일치 (${PRIZE_MONEY[RANK.FOURTH].toLocaleString()}원) - `,
  `5개 일치 (${PRIZE_MONEY[RANK.THIRD].toLocaleString()}원) - `,
  `5개 일치, 보너스 볼 일치 (${PRIZE_MONEY[
    RANK.SECOND
  ].toLocaleString()}원) - `,
  `6개 일치 (${PRIZE_MONEY[RANK.FIRST].toLocaleString()}원) - `,
];

export const ERROR_PREFIX = "[ERROR]";

export const ERROR_MESSAGES = {
  INVALID_AMOUNT_UNIT: `${ERROR_PREFIX} 구입금액은 ${LOTTO_PRICE}원 단위로 입력해야 합니다.`,
  INVALID_AMOUNT_TYPE: `${ERROR_PREFIX} 구입금액은 숫자(자연수)로 입력해야 합니다.`,
  INVALID_AMOUNT_MIN: `${ERROR_PREFIX} 구입금액은 ${LOTTO_PRICE}원 이상이어야 합니다.`,
  INVALID_LOTTO_COUNT: `${ERROR_PREFIX} 로또 번호는 ${LOTTO_NUMBER_COUNT}개여야 합니다.`,
  DUPLICATE_LOTTO_NUMBER: `${ERROR_PREFIX} 로또 번호에 중복된 숫자가 있으면 안 됩니다.`,
  WINNING_NAN: `${ERROR_PREFIX} 당첨 번호는 숫자여야 합니다.`,
  WINNING_COUNT: `${ERROR_PREFIX} 당첨 번호는 ${LOTTO_NUMBER_COUNT}개여야 합니다.`,
  WINNING_RANGE: `${ERROR_PREFIX} 당첨 번호는 ${MIN_LOTTO_NUMBER}~${MAX_LOTTO_NUMBER} 범위의 숫자여야 합니다.`,
  WINNING_DUPLICATE: `${ERROR_PREFIX} 당첨 번호에 중복된 숫자가 있으면 안 됩니다.`,
  BONUS_NAN: `${ERROR_PREFIX} 보너스 번호는 숫자여야 합니다.`,
  BONUS_RANGE: `${ERROR_PREFIX} 보너스 번호는 ${MIN_LOTTO_NUMBER}~${MAX_LOTTO_NUMBER} 범위의 숫자여야 합니다.`,
  BONUS_DUPLICATE: `${ERROR_PREFIX} 보너스 번호는 당첨 번호와 중복될 수 없습니다.`,
};
