import { ERROR_MESSAGE } from '../src/constant/index.js';
import Lotto from '../src/model/Lotto.js';

describe('로또 클래스 테스트', () => {
  describe('기능 테스트', () => {
    const lotto = Lotto.of([1, 2, 3, 4, 5, 6]);

    test('로또 한 장을 생성할 수 있다.', () => {
      expect(lotto).toBeInstanceOf(Lotto);
    });

    test('생성된 로또 번호를 확인할 수 있다.', () => {
      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('로또에 특정 번호가 포함되어 있는지 확인할 수 있다.', () => {
      expect(lotto.hasNumber(3)).toBe(true);
      expect(lotto.hasNumber(7)).toBe(false);
      expect(lotto.hasNumber(45)).toBe(false);
    });

    test('다른 로또 번호와 비교하여 일치하는 번호의 개수를 계산할 수 있다.', () => {
      expect(lotto.calculateMatchCount([5, 2, 6, 4, 1, 3])).toBe(6);
      expect(lotto.calculateMatchCount([45, 32, 1, 2, 3, 4])).toBe(4);
      expect(lotto.calculateMatchCount([45, 44, 43, 42, 41, 40])).toBe(0);
    });
  });

  describe('예외 테스트', () => {
    test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_LOTTO_LENGTH;

      expect(() => Lotto.of([1, 2, 3, 4, 5, 6, 7])).toThrow(msg);
    });

    test('로또 번호 범위가 1~45 사이가 아니라면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.OUT_OF_RANGE;

      expect(() => Lotto.of([1, 2, 3, 4, 5, 46])).toThrow(msg);
      expect(() => Lotto.of([0, 2, 3, 4, 5, 6])).toThrow(msg);
    });

    test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.DUPLICATE_NUMBER;

      expect(() => Lotto.of([1, 2, 3, 4, 5, 5])).toThrow(msg);
    });
  });
});
