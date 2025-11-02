import { ERROR_MESSAGES } from './Constants.js';
import Validation from './Validation.js';

describe('구입 금액 유효성 검사 (validatePurchaseAmount)', () => {
  // 1. 성공 케이스
  test('유효한 금액(1000원 단위의 양수)이 입력되면, 해당 숫자를 반환한다.', () => {
    const input = '8000';
    expect(Validation.validatePurchaseAmount(input)).toBe(8000);
  });

  // 2. 예외: 숫자가 아닌 경우
  test('숫자가 아닌 값이 입력되면 에러를 발생시킨다.', () => {
    const input = 'abcde';
    expect(() => Validation.validatePurchaseAmount(input)).toThrow(ERROR_MESSAGES.notANumber);
  });

  // 3. 예외: 공백 또는 빈 문자열
  test('공백이나 빈 문자열이 입력되면 에러를 발생시킨다.', () => {
    const inputEmpty = '';
    const inputSpace = ' '; // Number(' ')는 0이 되므로 notPositive에서도 걸리지만, notANumber로 먼저 걸러냄

    expect(() => Validation.validatePurchaseAmount(inputEmpty)).toThrow(ERROR_MESSAGES.notANumber);
    expect(() => Validation.validatePurchaseAmount(inputSpace)).toThrow(ERROR_MESSAGES.notANumber);
  });

  // 4. 예외: 0 또는 음수인 경우
  test('0 또는 음수가 입력되면 에러를 발생시킨다.', () => {
    const inputZero = '0';
    const inputNegative = '-1000';

    expect(() => Validation.validatePurchaseAmount(inputZero)).toThrow(ERROR_MESSAGES.notPositive);
    expect(() => Validation.validatePurchaseAmount(inputNegative)).toThrow(ERROR_MESSAGES.notPositive);
  });

  // 5. 예외: 1000원 단위가 아닌 경우
  test('1,000원 단위가 아닌 숫자가 입력되면 에러를 발생시킨다.', () => {
    const input = '1500';
    expect(() => Validation.validatePurchaseAmount(input)).toThrow(ERROR_MESSAGES.notInThousands);
  });
});
