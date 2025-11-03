import PurChaseValidator from '../../src/utils/PurchaseValidator.js';
import { ERROR } from '../../src/constants/Constants.js';

describe('PurChaseValidator 테스트', () => {
  describe('정상 입력 테스트', () => {
    test('유효한 금액', () => {
      expect(() => PurChaseValidator.validate('1000')).not.toThrow();
      expect(() => PurChaseValidator.validate('5000')).not.toThrow();
      expect(() => PurChaseValidator.validate('10000')).not.toThrow();
    });
  });

  describe('빈 값 검증 테스트', () => {
    test('빈 문자열', () => {
      expect(() => PurChaseValidator.validate('')).toThrow(ERROR.EMPTY_INPUT);
    });

    test('공백', () => {
      expect(() => PurChaseValidator.validate('   ')).toThrow(
        ERROR.EMPTY_INPUT
      );
    });

    test('null', () => {
      expect(() => PurChaseValidator.validate(null)).toThrow(ERROR.EMPTY_INPUT);
    });

    test('undefined', () => {
      expect(() => PurChaseValidator.validate(undefined)).toThrow(
        ERROR.EMPTY_INPUT
      );
    });
  });

  describe('숫자 형식 검증 테스트', () => {
    test('숫자가 아닌 문자', () => {
      expect(() => PurChaseValidator.validate('abc')).toThrow(
        ERROR.NOT_A_NUMBER
      );
    });

    test('숫자와 문자 혼합', () => {
      expect(() => PurChaseValidator.validate('100a')).toThrow(
        ERROR.NOT_A_NUMBER
      );
      expect(() => PurChaseValidator.validate('a100')).toThrow(
        ERROR.NOT_A_NUMBER
      );
    });
  });

  describe('양수 검증 테스트', () => {
    test('0', () => {
      expect(() => PurChaseValidator.validate('0')).toThrow(
        ERROR.NEGATIVE_NUMBER
      );
    });

    test('음수', () => {
      expect(() => PurChaseValidator.validate('-1000')).toThrow(
        ERROR.NEGATIVE_NUMBER
      );
      expect(() => PurChaseValidator.validate('-500')).toThrow(
        ERROR.NEGATIVE_NUMBER
      );
    });
  });

  describe('단위 검증 테스트', () => {
    test('1000으로 나누어떨어지지 않음', () => {
      expect(() => PurChaseValidator.validate('500')).toThrow(
        ERROR.INVALID_UNIT
      );
      expect(() => PurChaseValidator.validate('1500')).toThrow(
        ERROR.INVALID_UNIT
      );
      expect(() => PurChaseValidator.validate('999')).toThrow(
        ERROR.INVALID_UNIT
      );
    });

    test('1000원 단위', () => {
      expect(() => PurChaseValidator.validate('2000')).not.toThrow();
      expect(() => PurChaseValidator.validate('3000')).not.toThrow();
      expect(() => PurChaseValidator.validate('100000')).not.toThrow();
    });
  });
});
