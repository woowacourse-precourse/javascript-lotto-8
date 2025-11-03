export const MESSAGE = Object.freeze({
  // 입력 안내
  PURCHASE_AMOUNT_INPUT: '\n구입 금액을 입력해 주세요.\n',
  WINNING_NUMBERS_INPUT: '\n당첨 번호를 입력해 주세요.\n',
  BONUS_NUMBER_INPUT: '\n보너스 번호를 입력해 주세요.\n',

  // 출력 메시지
  NEW_LINE: '\n',
  PURCHASE_RESULT: (count) => `\n${count}개를 구매했습니다.`,
  LOTTO(numbers) {
    return `[${numbers.join(', ')}]`;
  },
  STATISTICS_TITLE: '\n당첨 통계',
  SEPARATOR: '---',
  LABEL: Object.freeze({
    3: '3개 일치',
    4: '4개 일치',
    5: '5개 일치',
    5.5: '5개 일치, 보너스 볼 일치',
    6: '6개 일치',
  }),
  RESULT_LINE: (label, prize, count) =>
    `${label} (${prize.toLocaleString()}원) - ${count}개`,
  PROFIT_RATE: (rate) => `총 수익률은 ${rate}%입니다.`,
});

export const RULE = Object.freeze({
  LOTTO_PRICE: 1000,
  LOTTO_NUMBER_COUNT: 6,
  LOTTO_NUMBER_MIN: 1,
  LOTTO_NUMBER_MAX: 45,
  RESULT_ORDER: Object.freeze(['3', '4', '5', '5.5', '6']),
  PRIZE_TABLE: Object.freeze({
    3: 5000,
    4: 50000,
    5: 1500000,
    5.5: 30000000,
    6: 2000000000,
  }),
});

export const ERROR_MESSAGE = Object.freeze({
  INVALID_ARRAY: '[ERROR] 로또 번호는 배열 형태로 전달되어야 합니다.',
  INVALID_LENGTH: '[ERROR] 로또 번호는 6개여야 합니다.',
  OUT_OF_RANGE: '[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.',
  DUPLICATED_NUMBER: '[ERROR] 로또 번호에 중복된 숫자가 있습니다.',
  INVALID_TYPE: '[ERROR] 숫자가 아닌 값이 포함되어 있습니다.',
  INVALID_AMOUNT_FORMAT:
    '[ERROR] 로또 구입 금액은 1,000원 이상의 정수여야 합니다.',
  INVALID_AMOUNT: '[ERROR] 구입 금액은 1,000원 단위의 숫자여야 합니다.',
  BONUS_DUPLICATE: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
});
