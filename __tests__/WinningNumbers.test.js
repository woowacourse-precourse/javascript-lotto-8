import WinningNumbers from '../src/model/WinningNumbers.js';
import Lotto from '../src/model/Lotto.js';
import { ERROR_MESSAGE } from '../src/constant/index.js';

describe('WinningNumbers 클래스 테스트', () => {
  describe('기능 테스트', () => {
    test('콤마로 구분된 당첨 번호 문자열을 통해 WinningNumbers 객체를 생성할 수 있다.', () => {
      const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');
      expect(winningNumbers).toBeInstanceOf(WinningNumbers);
    });

    test('당첨 번호와 로또를 비교하여 일치하는 개수를 계산할 수 있다.', () => {
      const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');
      const lotto = Lotto.of([1, 2, 3, 7, 8, 9]);
      expect(winningNumbers.matchCount(lotto)).toBe(3);
    });

    test('특정 번호가 당첨 번호에 포함되어 있는지 확인할 수 있다.', () => {
      const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');
      expect(winningNumbers.has(3)).toBe(true);
      expect(winningNumbers.has(10)).toBe(false);
    });
  });

  describe('예외 테스트', () => {
    test('당첨 번호의 개수가 6개가 아니면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_LOTTO_LENGTH;

      expect(() => WinningNumbers.of('1,2,3,4,5')).toThrow(msg);
      expect(() => WinningNumbers.of('1,2,3,4,5,6,7')).toThrow(msg);
    });

    test('양의 정수가 아닌 번호가 있으면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_NUMBER_TYPE;

      expect(() => WinningNumbers.of('1,2,3,4,5,0')).toThrow(msg);
      expect(() => WinningNumbers.of('-1,2,3,4,5,6')).toThrow(msg);
      expect(() => WinningNumbers.of('1,2,3.5,4,5,6')).toThrow(msg);
    });

    test('번호가 1~45 범위를 벗어나면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.OUT_OF_RANGE;

      expect(() => WinningNumbers.of('1,2,3,4,5,46')).toThrow(msg);
    });

    test('숫자가 아닌 값이 포함되어 있으면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_NUMBER_TYPE;

      expect(() => WinningNumbers.of('1,2,3,4,5,a')).toThrow(msg);
    });

    test('중복되는 값이 있다면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.DUPLICATE_NUMBER;

      expect(() => WinningNumbers.of('1,2,3,4,5,5')).toThrow(msg);
    });
  });
});
