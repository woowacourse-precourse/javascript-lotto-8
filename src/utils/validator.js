import { ERROR } from '../constants/error.js';
import { LOTTO } from '../constants/lotto.js';

const validatePurchaseAmount = (input) => {
  const amount = Number(input);

  if (Number.isNaN(amount)) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  if (amount % LOTTO.PRICE !== 0) {
    throw new Error(ERROR.INVALID_AMOUNT);
  }

  return amount;
};

export default validatePurchaseAmount;
