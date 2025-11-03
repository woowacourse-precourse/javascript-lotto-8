import { ERROR_MESSAGE, LOTTO_RULES } from './Constant.js';

const validatePurchaseAmount = (input) => {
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

const validateWinningNumbers = (numbers) => {
  // 숫자가 6개가 아닌 경우
  if (numbers.length !== LOTTO_RULES.NUMBERS_COUNT) {
    throw new Error(ERROR_MESSAGE.INVALID_WINNING_NUMBER_COUNT);
  }

  // 1~45 범위 밖의 숫자
  const isOutOfRange = numbers.some(
    (number) =>
      isNaN(number) ||
      number < LOTTO_RULES.MIN_NUMBER ||
      number > LOTTO_RULES.MAX_NUMBER,
  );
  if (isOutOfRange) {
    throw new Error(ERROR_MESSAGE.INVALID_NUMBER_RANGE);
  }

  // 중복 숫자가 있는 경우
  const uniqueNumbers = new Set(numbers);
  if (uniqueNumbers.size !== numbers.length) {
    throw new Error(ERROR_MESSAGE.DUPLICATE_WINNING_NUMBERS);
  }
};

const validateBonusNumber = (input, winningNumbers) => {
  // 숫자가 아닌 경우
  if (input.trim() === '' || isNaN(Number(input))) {
    throw new Error(ERROR_MESSAGE.NOT_A_NUMBER);
  }

  const bonusNumber = Number(input);

  // 1~45 범위 밖의 숫자인 경우
  if (
    bonusNumber < LOTTO_RULES.MIN_NUMBER ||
    bonusNumber > LOTTO_RULES.MAX_NUMBER
  ) {
    throw new Error(ERROR_MESSAGE.INVALID_NUMBER_RANGE);
  }

  // 당첨 번호와 중복되는 경우
  if (winningNumbers.includes(bonusNumber)) {
    throw new Error(ERROR_MESSAGE.DUPLICATE_BONUS_NUMBER);
  }
};

export {
  validatePurchaseAmount,
  validateWinningNumbers,
  validateBonusNumber,
};