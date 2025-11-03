import LOTTO_CONFIG from '../constants/lottoConfig.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

function validateNotEmpty(input, errorMessage) {
  if (input.trim() === '') {
    throw new Error(errorMessage);
  }
}

function validateIsNumeric(input, errorMessage) {
  if (isNaN(input.trim())) {
    throw new Error(errorMessage);
  }
}

function validateRange(number, errorMessage) {
  if (number < LOTTO_CONFIG.MIN_LOTTO_NUMBER || number > LOTTO_CONFIG.MAX_LOTTO_NUMBER) {
    throw new Error(errorMessage);
  }
}

export function validatePurchaseAmountInput(input) {
  validateNotEmpty(input, ERROR_MESSAGES.PURCHASE_AMOUNT_INPUT_EMPTY);
  validateIsNumeric(input, ERROR_MESSAGES.PURCHASE_AMOUNT_INPUT_NOT_NUMERIC);
}

export function validatePurchaseAmount(purchaseAmount) {
  if (purchaseAmount < LOTTO_CONFIG.PER_LOTTO_PRICE) {
    throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_TOO_SMALL);
  }
  if (purchaseAmount % LOTTO_CONFIG.PER_LOTTO_PRICE !== 0) {
    throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_DIVISIBLE);
  }
}

export function validateWinningLottoNumbersInput(input) {
  validateNotEmpty(input, ERROR_MESSAGES.WINNING_LOTTO_NUMBERS_INPUT_EMPTY);
  const VALID_PATTERN = /^\d+(?:\s*,\s*\d+)*$/;
  if (!VALID_PATTERN.test(input.trim())) {
    throw new Error(ERROR_MESSAGES.WINNING_LOTTO_NUMBERS_INPUT_INVALID);
  }
}

export function validateLottoNumbers(lottoNumbers) {
  if (lottoNumbers.length !== LOTTO_CONFIG.LOTTO_NUMBERS_LENGTH) {
    throw new Error(ERROR_MESSAGES.LOTTO_NUMBERS_INVALID_LENGTH);
  }
  if (new Set(lottoNumbers).size !== lottoNumbers.length) {
    throw new Error(ERROR_MESSAGES.LOTTO_NUMBERS_DUPLICATED);
  }
  lottoNumbers.forEach((number) => {
    validateRange(number, ERROR_MESSAGES.LOTTO_NUMBERS_OUT_OF_RANGE);
  });
}

export function validateBonusNumberInput(input) {
  validateNotEmpty(input, ERROR_MESSAGES.BONUS_NUMBER_INPUT_EMPTY);
  validateIsNumeric(input, ERROR_MESSAGES.BONUS_NUMBER_INPUT_NOT_NUMERIC);
}

export function validateBonusNumber(bonusNumber, winningNumbers) {
  validateRange(bonusNumber, ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE);
  if (winningNumbers.includes(bonusNumber)) {
    throw new Error(ERROR_MESSAGES.BONUS_NUMBER_DUPLICATED);
  }
}
