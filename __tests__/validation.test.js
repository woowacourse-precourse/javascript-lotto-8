
import { validatePurchaseAmount } from '../src/Validation.js';
import { ERROR_MESSAGE } from '../src/Constant.js';

describe('구입 금액 유효성 검사 (validatePurchaseAmount)', () => {
  test('구입 금액이 1000원 단위가 아니면 에러를 발생시킨다.', () => {
    // given
    const input = '1500';

    // when & then
    expect(() => validatePurchaseAmount(input)).toThrow(
      ERROR_MESSAGE.INVALID_PURCHASE_UNIT,
    );
  });

  test('구입 금액이 1000원 미만이면 (0원) 에러를 발생시킨다.', () => {
    // given
    const input = '0';

    // when & then
    expect(() => validatePurchaseAmount(input)).toThrow(
      ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT,
    );
  });

  test('구입 금액이 음수이면 에러를 발생시킨다.', () => {
    // given
    const input = '-1000';

    // when & then
    expect(() => validatePurchaseAmount(input)).toThrow(
      ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT,
    );
  });

  test('구입 금액이 숫자가 아닌 문자열이면 에러를 발생시킨다.', () => {
    // given
    const input = 'abcde';

    // when & then
    expect(() => validatePurchaseAmount(input)).toThrow(
      ERROR_MESSAGE.NOT_A_NUMBER,
    );
  });

  test('구입 금액이 빈 값이면 에러를 발생시킨다.', () => {
    // given
    const input = '';

    // when & then
    expect(() => validatePurchaseAmount(input)).toThrow(
      ERROR_MESSAGE.NOT_A_NUMBER,
    );
  });

  test('유효한 구입 금액 (1000원 단위의 양수)은 에러를 발생시키지 않는다.', () => {
    // given
    const input = '8000';

    // when & then
    expect(() => validatePurchaseAmount(input)).not.toThrow();
  });
});