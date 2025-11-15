
import {
  validatePurchaseAmount,
  validateWinningNumbers,
  validateBonusNumber,
} from '../src/Validation.js';
import { ERROR_MESSAGE } from '../src/Constant.js';

// 구입 금액 증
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

// 당첨 번호 검증
describe('당첨 번호 유효성 검사 (validateWinningNumbers)', () => {
  test('당첨 번호가 6개가 아니면 에러를 발생시킨다.', () => {
    // given
    const input = [1, 2, 3, 4, 5];

    // when & then
    expect(() => validateWinningNumbers(input)).toThrow(
      ERROR_MESSAGE.INVALID_WINNING_NUMBER_COUNT,
    );
  });

  test('당첨 번호 중 1~45 범위를 벗어난 숫자가 있으면 에러를 발생시킨다.', () => {
    // given
    const input = [1, 2, 3, 4, 5, 46];

    // when & then
    expect(() => validateWinningNumbers(input)).toThrow(
      ERROR_MESSAGE.INVALID_NUMBER_RANGE,
    );
  });

  test('당첨 번호 중 중복된 숫자가 있으면 에러를 발생시킨다.', () => {
    // given
    const input = [1, 2, 3, 4, 5, 5];

    // when & then
    expect(() => validateWinningNumbers(input)).toThrow(
      ERROR_MESSAGE.DUPLICATE_WINNING_NUMBERS,
    );
  });

  test('당첨 번호 중 숫자가 아닌 값(NaN)이 포함되면 에러를 발생시킨다.', () => {
    // given
    const input = [1, 2, 3, 4, 5, NaN];

    // when & then
    expect(() => validateWinningNumbers(input)).toThrow(
      ERROR_MESSAGE.INVALID_NUMBER_RANGE,
    );
  });

  test('유효한 당첨 번호(6개, 범위 내, 중복 없음)는 에러를 발생시키지 않는다.', () => {
    // given
    const input = [7, 14, 21, 28, 35, 42];

    // when & then
    expect(() => validateWinningNumbers(input)).not.toThrow();
  });
});

// 보너스 번호 검증
describe('보너스 번호 유효성 검사 (validateBonusNumber)', () => {
  const winningNumbers = [1, 2, 3, 4, 5, 6];

  test('보너스 번호가 1~45 범위를 벗어나면 에러를 발생시킨다.', () => {
    // given
    const input = '46';

    // when & then
    expect(() => validateBonusNumber(input, winningNumbers)).toThrow(
      ERROR_MESSAGE.INVALID_NUMBER_RANGE,
    );
  });

  test('보너스 번호가 숫자가 아닌 문자열이면 에러를 발생시킨다.', () => {
    // given
    const input = 'a';

    // when & then
    expect(() => validateBonusNumber(input, winningNumbers)).toThrow(
      ERROR_MESSAGE.NOT_A_NUMBER,
    );
  });

  test('보너스 번호가 빈 값이면 에러를 발생시킨다.', () => {
    // given
    const input = '';

    // when & then
    expect(() => validateBonusNumber(input, winningNumbers)).toThrow(
      ERROR_MESSAGE.NOT_A_NUMBER,
    );
  });

  test('보너스 번호가 당첨 번호와 중복되면 에러를 발생시킨다.', () => {
    // given
    const input = '6';

    // when & then
    expect(() => validateBonusNumber(input, winningNumbers)).toThrow(
      ERROR_MESSAGE.DUPLICATE_BONUS_NUMBER,
    );
  });

  test('유효한 보너스 번호는 에러를 발생시키지 않는다.', () => {
    // given
    const input = '7';

    // when & then
    expect(() => validateBonusNumber(input, winningNumbers)).not.toThrow();
  });
});