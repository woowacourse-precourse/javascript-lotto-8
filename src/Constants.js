export const INPUT_PROMPTS = {
  PURCHASE_AMOUNT: "구입금액을 입력해 주세요.\n",
  WINNING_NUMBERS: "\n당첨 번호를 입력해 주세요.\n",
  BONUS_NUMBER: "\n보너스 번호를 입력해 주세요.\n",
};

export const OUTPUT_MESSAGES = {
  PURCHASE_RESULT: (count) => `\n${count}개를 구매했습니다.`,
};

export const LOTTO_CONFIG = {
  MIN_NUMBER: 1,
  MAX_NUMBER: 45,
  LOTTO_NUMBER_COUNT: 6,
  LOTTO_PRICE: 1000,
};

export const RANK = {
  FIRST: 1,
  SECOND: 2,
  THIRD: 3,
  FOURTH: 4,
  FIFTH: 5,
};

export const PRIZES = {
  5: 5000,
  4: 50000,
  3: 1500000,
  2: 30000000,
  1: 2000000000,
};
