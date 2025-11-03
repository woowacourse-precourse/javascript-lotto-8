import { ERROR_MESSAGE, LOTTO_RULES } from './Constant.js';
export const validatePurchaseAmount = (input) => {
  // 숫자가 아닌 경우
  if (input.trim() === '' || isNaN(Number(input))) {
    throw new Error(ERROR_MESSAGE.NOT_A_NUMBER);
  }

  const amount = Number(input);

  // 1000원 미만인 경우
  if (amount < LOTTO_RULES.PRICE) {
    throw new Error(ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT);
  }

  // 1000원 단위가 아닌 경우
  if (amount % LOTTO_RULES.PRICE !== 0) {
    throw new Error(ERROR_MESSAGE.INVALID_PURCHASE_UNIT);
  }
};
