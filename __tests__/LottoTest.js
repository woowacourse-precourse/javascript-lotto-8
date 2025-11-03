import Lotto from '../src/Lotto.js';
import ERROR_MESSAGES from '../src/constants/errorMessages.js';

describe('Lotto', () => {
  describe('생성자', () => {
    test('유효한 로또 번호 6개로 객체를 생성한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const lotto = new Lotto(numbers);

      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('로또 번호의 개수가 6개가 넘으면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 6, 7];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_INVALID_LENGTH);
    });

    test('로또 번호가 6개보다 적으면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_INVALID_LENGTH);
    });

    test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 5];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_DUPLICATED);
    });

    test('로또 번호가 1보다 작으면 예외가 발생한다', () => {
      const numbers = [0, 2, 3, 4, 5, 6];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_OUT_OF_RANGE);
    });

    test('로또 번호가 45보다 크면 예외가 발생한다', () => {
      const numbers = [1, 2, 3, 4, 5, 46];

      expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.LOTTO_NUMBERS_OUT_OF_RANGE);
    });
  });
});
