import { ERROR } from '../constants/error.js';
import { LOTTO } from '../constants/lotto.js';

const isNotNumber = (value) => Number.isNaN(Number(value));
const isOutOfRange = (num) => num < 1 || num > 45;

/**
 * 공통 유효성 검사 함수
 */
const validateNumbers = (numbers, expectedLength = 6) => {
  if (numbers.length !== expectedLength) {
    throw new Error(ERROR.INVALID_WINNING_COUNT);
  }

  if (numbers.some(isNotNumber)) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  if (numbers.some(isOutOfRange)) {
    throw new Error(ERROR.INVALID_NUMBER_RANGE);
  }

  if (new Set(numbers).size !== numbers.length) {
    throw new Error(ERROR.DUPLICATED_NUMBER);
  }
};

/**
 * 구입 금액 검증
 */
const validatePurchaseAmount = (input) => {
  const amount = Number(input);

  if (isNotNumber(amount)) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  if (amount <= 0 || amount % LOTTO.PRICE !== 0) {
    throw new Error(ERROR.INVALID_AMOUNT);
  }

  return amount;
};

/**
 * 당첨 번호 검증
 */
const validateWinningNumbers = (input) => {
  let numbers;

  if (typeof input === 'string') {
    numbers = input.split(',').map((num) => Number(num.trim()));
  } else if (Array.isArray(input)) {
    numbers = input.map((num) => Number(num));
  } else {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  validateNumbers(numbers);
  return numbers;
};


/**
 * 보너스 번호 검증
 */
const validateBonusNumber = (bonusNumber, winningNumbers) => {
  const number = Number(bonusNumber);

  if (isNotNumber(number)) {
    throw new Error(ERROR.NOT_A_NUMBER);
  }

  if (isOutOfRange(number)) {
    throw new Error(ERROR.INVALID_NUMBER_RANGE);
  }

  if (winningNumbers.includes(number)) {
    throw new Error(ERROR.DUPLICATED_BONUS);
  }
};

export { validatePurchaseAmount, validateWinningNumbers, validateBonusNumber };
