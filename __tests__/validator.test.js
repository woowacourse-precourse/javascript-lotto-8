import {
  validatePurchaseAmount,
  validateWinningNumbers,
  validateBonusNumber,
} from '../src/utils/validator.js';
import { ERROR } from '../src/constants/error.js';

describe('Validator Tests', () => {
  describe('validatePurchaseAmount', () => {
    test('non-number input throws', () => {
      expect(() => validatePurchaseAmount('abc')).toThrow(ERROR.NOT_A_NUMBER);
    });

    test('amount not multiple of 1000 throws', () => {
      expect(() => validatePurchaseAmount('2500')).toThrow(ERROR.INVALID_AMOUNT);
    });

    test('valid amount returns number', () => {
      expect(validatePurchaseAmount('3000')).toBe(3000);
    });
  });

  describe('validateWinningNumbers', () => {
    test('less than 6 numbers throws', () => {
      expect(() => validateWinningNumbers('1,2,3')).toThrow(ERROR.INVALID_WINNING_COUNT);
    });

    test('non-number input throws', () => {
      expect(() => validateWinningNumbers('1,2,3,4,5,a')).toThrow(ERROR.NOT_A_NUMBER);
    });

    test('numbers out of range throws', () => {
      expect(() => validateWinningNumbers('0,2,3,4,5,6')).toThrow(ERROR.INVALID_NUMBER_RANGE);
      expect(() => validateWinningNumbers('1,2,3,4,5,46')).toThrow(ERROR.INVALID_NUMBER_RANGE);
    });

    test('duplicate numbers throws', () => {
      expect(() => validateWinningNumbers('1,2,3,4,5,5')).toThrow(ERROR.DUPLICATED_NUMBER);
    });

    test('valid numbers returns array', () => {
      expect(validateWinningNumbers('1,2,3,4,5,6')).toEqual([1,2,3,4,5,6]);
    });
  });

  describe('validateBonusNumber', () => {
    const winningNumbers = [1,2,3,4,5,6];

    test('non-number input throws', () => {
      expect(() => validateBonusNumber('a', winningNumbers)).toThrow(ERROR.NOT_A_NUMBER);
    });

    test('number out of range throws', () => {
      expect(() => validateBonusNumber(0, winningNumbers)).toThrow(ERROR.INVALID_NUMBER_RANGE);
      expect(() => validateBonusNumber(46, winningNumbers)).toThrow(ERROR.INVALID_NUMBER_RANGE);
    });

    test('bonus number duplicate with winning numbers throws', () => {
      expect(() => validateBonusNumber(3, winningNumbers)).toThrow(ERROR.DUPLICATED_BONUS);
    });

    test('valid bonus number passes', () => {
      expect(() => validateBonusNumber(7, winningNumbers)).not.toThrow();
    });
  });
});
