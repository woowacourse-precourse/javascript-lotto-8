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

const validateWinningNumbers = (input) => {
  const numbers = input.split(',').map((num) => Number(num.trim()));

  if (numbers.length !== 6) {
    throw new Error(ERROR.INVALID_WINNING_COUNT);
  }

  if (numbers.some((num) => Number.isNaN(num))) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  const isOutOfRange = numbers.some((num) => num < 1 || num > 45);
  if (isOutOfRange) {
    throw new Error(ERROR.INVALID_NUMBER_RANGE);
  }

  const hasDuplicates = new Set(numbers).size !== numbers.length;
  if (hasDuplicates) {
    throw new Error(ERROR.DUPLICATED_NUMBER);
  }

  return numbers;
};

const validateBonusNumber = (bonusNumber, winningNumbers) => {
  if (Number.isNaN(bonusNumber)) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  if (bonusNumber < 1 || bonusNumber > 45) {
    throw new Error(ERROR.INVALID_NUMBER_RANGE);
  }

  if (winningNumbers.includes(bonusNumber)) {
    throw new Error(ERROR.DUPLICATED_BONUS);
  }
};

export { validatePurchaseAmount, validateWinningNumbers, validateBonusNumber };
