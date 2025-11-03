import BonusNumber from './BonusNumber.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

describe('BonusNumber', () => {
  describe('생성자', () => {
    const winningNumbers = [1, 2, 3, 4, 5, 6];

    test('유효한 보너스 번호로 객체를 생성한다', () => {
      const bonusNumber = new BonusNumber(7, winningNumbers);

      expect(bonusNumber.getNumber()).toBe(7);
    });

    test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다', () => {
      expect(() => new BonusNumber(6, winningNumbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_DUPLICATED
      );
    });

    test('보너스 번호가 1보다 작으면 예외가 발생한다', () => {
      expect(() => new BonusNumber(0, winningNumbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE
      );
    });

    test('보너스 번호가 45보다 크면 예외가 발생한다', () => {
      expect(() => new BonusNumber(46, winningNumbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE
      );
    });
  });
});
