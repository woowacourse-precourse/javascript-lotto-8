import { validateAmount, validateLottoNumbers, validateBonus } from '../src/service/Validator.js';
import { ERROR } from '../src/model/constants.js';

describe('Validator', () => {
  test('금액 유효성 예외', () => {
    expect(() => validateAmount(0)).toThrow(ERROR.AMOUNT);
    expect(() => validateAmount(1500)).toThrow(ERROR.AMOUNT);
    expect(() => validateAmount('5000')).toThrow(ERROR.AMOUNT);
    expect(() => validateAmount(2000)).not.toThrow();
  });

  test('로또 번호 배열 예외', () => {
    expect(() => validateLottoNumbers([1,2,3,4,5])).toThrow(ERROR.NUM_COUNT);
    expect(() => validateLottoNumbers([1,1,2,3,4,5])).toThrow(ERROR.DUPLICATE);
    expect(() => validateLottoNumbers([1,2,3,4,5,46])).toThrow(ERROR.RANGE);
    expect(() => validateLottoNumbers([1,2,3,4,5,6])).not.toThrow();
  });

  test('보너스 예외(중복·범위)', () => {
    expect(() => validateBonus(46, [1,2,3,4,5,6])).toThrow(ERROR.RANGE);
    expect(() => validateBonus(5, [1,2,3,4,5,6])).toThrow(ERROR.BONUS_DUP);
    expect(() => validateBonus(7, [1,2,3,4,5,6])).not.toThrow();
  });
});
