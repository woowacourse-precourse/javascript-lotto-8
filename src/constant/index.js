export const LOTTO = {
  LENGTH: 6,
  RANGE_MIN: 1,
  RANGE_MAX: 45,
  PRICE: 1000,
};

export const SYMBOL = Object.freeze({
  SEPARATOR: ',',
});

export const INPUT_MESSAGE = Object.freeze({
  MONEY: '구입금액을 입력해 주세요.\n',
  WINNING_NUMBERS: '\n당첨 번호를 입력해 주세요.\n',
  BONUS_NUMBER: '\n보너스 번호를 입력해 주세요.\n',
});

export const ERROR_MESSAGE = Object.freeze({
  PREFIX: '[ERROR]',
  INVALID_NUMBER_TYPE: '양의 정수만 입력할 수 있습니다.',
  OUT_OF_RANGE: `번호는 ${LOTTO.RANGE_MIN}부터 ${LOTTO.RANGE_MAX} 사이여야 합니다.`,
  DUPLICATE_NUMBER: '중복된 숫자는 허용되지 않습니다.',
  INVALID_LOTTO_LENGTH: `로또 번호는 ${LOTTO.LENGTH}개여야 합니다.`,
  DUPLICATE_WITH_WINNING_NUMBER:
    '보너스 번호는 당첨 번호와 중복될 수 없습니다.',
  NOT_DIVISIBLE_PRICE: `금액은 로또 가격(${LOTTO.PRICE}원)으로 나누어 떨어져야 합니다.`,
});

export const OUTPUT_MESSAGE = Object.freeze({
  BUY_COUNT: (count) => `\n${count}개를 구매했습니다.`,
  LOTTO_LIST: (lottos) => `${lottos.join('\n')}`,
  SUMMARY_HEADER: '\n당첨 통계\n---',
  SUMMARY_RESULT: (summary) => `${summary.join('\n')}`,
  PROFIT: (profit) => `총 수익률은 ${profit}%입니다.`,
});
