export const PROMPTS = Object.freeze({
  purchaseAmount: '구입금액을 입력해 주세요.\n',
});

export const ERROR_MESSAGES = Object.freeze({
  notANumber: '[ERROR] 숫자가 아닙니다.',
  notInThousands: '[ERROR] 1,000원 단위로 입력해야 합니다.',
  notPositive: '[ERROR] 0보다 큰 금액을 입력해야 합니다.',
});

export const LOTTO_SETTINGS = Object.freeze({
  pricePerTicket: 1000,
  minNumber: 1,
  maxNumber: 45,
  numberCount: 6,
});
