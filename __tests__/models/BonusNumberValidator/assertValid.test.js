import Lotto from '../../../src/Lotto';
import BonusNumberValidator from '../../../src/models/BonusNumberValidator';

describe('BonusNumberValidator 클래스 assertValid', () => {
  test('보너스 번호가 당첨번호 조합에 없으면 예외가 발생하지 않아야 한다.', () => {
    // given
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = 7;

    // when
    // then
    expect(() => {
      BonusNumberValidator.assertValid(winningLotto, bonusNumber);
    }).not.toThrow();
  });

  test('보너스 번호가 숫자가 아니면 예외가 발생해야 한다.', () => {
    // given
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = NaN;

    // when
    // then
    expect(() => {
      BonusNumberValidator.assertValid(winningLotto, bonusNumber);
    }).toThrow('[ERROR]');
  });

  test('보너스 번호가 1~45 사이의 정수가 아니면 예외가 발생해야 한다.', () => {
    // given
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = 46;

    // when
    // then
    expect(() => {
      BonusNumberValidator.assertValid(winningLotto, bonusNumber);
    }).toThrow('[ERROR]');
  });

  test('보너스 번호가 당첨번호 조합에 있으면 예외가 발생해야 한다.', () => {
    // given
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = 1;

    // when
    // then
    expect(() => {
      BonusNumberValidator.assertValid(winningLotto, bonusNumber);
    }).toThrow('[ERROR]');
  });
});
