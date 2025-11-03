import BonusNumberValidator from '../../src/utils/BonusNumberValidator.js';
import { ERROR } from '../../src/constants/Constants.js';

describe('BonusNumberValidator 테스트', () => {
  test('유효한 보너스 번호', () => {
    expect(() =>
      BonusNumberValidator.validate('7', [1, 2, 3, 4, 5, 6])
    ).not.toThrow();
  });

  test('빈 입력', () => {
    expect(() => BonusNumberValidator.validate('', [1, 2, 3, 4, 5, 6])).toThrow(
      ERROR.EMPTY_INPUT
    );
    expect(() =>
      BonusNumberValidator.validate('  ', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.EMPTY_INPUT);
  });

  test('숫자가 아닌 입력', () => {
    expect(() =>
      BonusNumberValidator.validate('abc', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.NOT_A_NUMBER);
    expect(() =>
      BonusNumberValidator.validate('1.5', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.NOT_A_NUMBER);
  });

  test('범위 밖 숫자', () => {
    expect(() =>
      BonusNumberValidator.validate('0', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.INVALID_RANGE);
    expect(() =>
      BonusNumberValidator.validate('46', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.INVALID_RANGE);
    expect(() =>
      BonusNumberValidator.validate('-1', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.INVALID_RANGE);
  });

  test('당첨 번호와 중복', () => {
    expect(() =>
      BonusNumberValidator.validate('1', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.NOT_UNIQUE);
    expect(() =>
      BonusNumberValidator.validate('6', [1, 2, 3, 4, 5, 6])
    ).toThrow(ERROR.NOT_UNIQUE);
  });
});
