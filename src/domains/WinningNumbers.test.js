import Lotto from '../Lotto.js';
import BonusNumber from './BonusNumber.js';
import WinningNumbers from './WinningNumbers.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

describe('WinningNumbers', () => {
  describe('생성자', () => {
    test('유효한 당첨 번호와 보너스 번호로 객체를 생성한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 7;
      const lotto = new Lotto(numbers);
      const bonus = new BonusNumber(bonusNumber, numbers);

      const winningNumbers = new WinningNumbers(lotto, bonus);

      expect(winningNumbers.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
      expect(winningNumbers.getBonusNumber()).toBe(7);
    });

    test('당첨 번호에 중복이 있으면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 5];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_DUPLICATED);
    });

    test('당첨 번호가 6개가 아니면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_INVALID_LENGTH);
    });

    test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 6;

      expect(() => new BonusNumber(bonusNumber, numbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_DUPLICATED
      );
    });

    test('보너스 번호가 1보다 작으면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 0;

      expect(() => new BonusNumber(bonusNumber, numbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE
      );
    });

    test('보너스 번호가 45보다 크면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 46;

      expect(() => new BonusNumber(bonusNumber, numbers)).toThrow(
        ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE
      );
    });
  });
});
