import BonusNumber from '../src/model/BonusNumber.js';
import WinningNumbers from '../src/model/WinningNumbers.js';
import Lotto from '../src/model/Lotto.js';
import { ERROR_MESSAGE } from '../src/constant/index.js';

describe('BonusNumber 클래스 테스트', () => {
  describe('기능 테스트', () => {
    test('보너스 번호를 통해 BonusNumber 객체를 생성할 수 있다.', () => {
      const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');
      const bonusNumber = BonusNumber.of('7', winningNumbers);
      expect(bonusNumber).toBeInstanceOf(BonusNumber);
    });

    test('보너스 번호가 특정 로또에 포함되어 있는지 확인할 수 있다.', () => {
      const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');
      const bonusNumber = BonusNumber.of(7, winningNumbers);
      const lotto = Lotto.of([7, 8, 9, 10, 11, 12]);
      expect(bonusNumber.isIncludeLotto(lotto)).toBe(true);
    });
  });

  describe('예외 테스트', () => {
    const winningNumbers = WinningNumbers.of('1,2,3,4,5,6');

    test('보너스 번호가 양의 정수가 아니면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_NUMBER_TYPE;

      expect(() => BonusNumber.of('a', winningNumbers)).toThrow(msg);
      expect(() => BonusNumber.of(0, winningNumbers)).toThrow(msg);
      expect(() => BonusNumber.of(-5, winningNumbers)).toThrow(msg);
    });

    test('보너스 번호가 1~45 범위를 벗어나면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.OUT_OF_RANGE;

      expect(() => BonusNumber.of(46, winningNumbers)).toThrow(msg);
      expect(() => BonusNumber.of(100, winningNumbers)).toThrow(msg);
    });

    test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.DUPLICATE_WITH_WINNING_NUMBER;

      expect(() => BonusNumber.of(6, winningNumbers)).toThrow(msg);
      expect(() => BonusNumber.of(1, winningNumbers)).toThrow(msg);
    });
  });
});
