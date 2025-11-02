export const ERROR = {
  INVALID_LOTTO_COUNT: '[ERROR] 로또 번호는 6개여야 합니다.\n',
  EMPTY_INPUT: '[ERROR] 입력값이 존재하지 않습니다.\n',
  NOT_A_NUMBER: '[ERROR] 입력값이 숫자가 아닙니다.\n',
  NEGATIVE_NUMBER: '[ERROR] 양수를 입력해 주세요.\n',
  INVALID_UNIT: '[ERROR] 금액은 1000단위로 입력 가능합니다.\n',
  INVALID_NUMBER_LENGTH: '[ERROR] 당첨 번호는 6자리여야 합니다.\n',
  NOT_UNIQUE: '[ERROR] 중복된 숫자가 있습니다.\n',
  INVALID_RANGE: '[ERROR] 범위 내에 존재하는 숫자가 아닙니다.\n',
};

export const PROMPT = {
  PURCHASE_AMOUT: '구입금액을 입력해 주세요.\n',
  DRAW_NUMBER: '\n당첨 번호를 입력해 주세요.\n',
  BONUS_NUMBER: '\n보너스 번호를 입력해 주세요.\n',
};

export const PRINT = {
  PURCHASE_AMOUT: (count) => `\n${count}개를 구매했습니다.`,
  PROFIT_RATE: (rate) => `총 수익률은 ${rate}%입니다.`,
  STATISTICS_TITLE: '\n당첨 통계\n---',
  RANK_RESULT: (match, prize, count) =>
    `${match}개 일치 (${prize.toLocaleString()}원) - ${count}개`,
};
