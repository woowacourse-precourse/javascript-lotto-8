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

describe('당첨 번호 유효성 검사 (validateWinningNumbers)', () => {
  // 1. 성공 케이스
  test('유효한 6개의 숫자가 쉼표로 구분되어 입력되면, 숫자 배열을 반환한다.', () => {
    const input = '1,2,3,4,5,6';
    expect(Validation.validateWinningNumbers(input)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  // 2. 예외: 번호 개수가 6개가 아닌 경우
  test('번호가 6개가 아니면 에러를 발생시킨다.', () => {
    const input = '1,2,3,4,5';
    expect(() => Validation.validateWinningNumbers(input)).toThrow(ERROR_MESSAGES.invalidWinningLength);
  });

  // 3. 예외: 숫자가 아닌 값이 포함된 경우
  test('숫자가 아닌 값이 포함되면 에러를 발생시킨다.', () => {
    const input = '1,2,3,4,5,abc';
    expect(() => Validation.validateWinningNumbers(input)).toThrow(ERROR_MESSAGES.invalidWinningNumber);
  });

  // 4. 예외: 공백이 포함된 경우
  test('쉼표만 연속으로 입력되거나(공백) 하면 에러를 발생시킨다.', () => {
    const input = '1,2,3,,5,6'; // 공백은 0이 됨 (map(Number) -> 0)
    expect(() => Validation.validateWinningNumbers(input)).toThrow(ERROR_MESSAGES.invalidWinningNumber);
  });

  // 5. 예외: 번호가 1~45 범위를 벗어난 경우
  test('번호가 1~45 범위를 벗어나면 에러를 발생시킨다.', () => {
    const inputOver = '1,2,3,4,5,46';
    const inputUnder = '-1,1,2,3,4,5';

    expect(() => Validation.validateWinningNumbers(inputOver)).toThrow(ERROR_MESSAGES.invalidWinningRange);
    expect(() => Validation.validateWinningNumbers(inputUnder)).toThrow(ERROR_MESSAGES.invalidWinningRange);
  });

  // 6. 예외: 번호가 중복된 경우
  test('번호에 중복된 숫자가 있으면 에러를 발생시킨다.', () => {
    const input = '1,2,3,4,5,5';
    expect(() => Validation.validateWinningNumbers(input)).toThrow(ERROR_MESSAGES.duplicateWinningNumbers);
  });
});

describe('보너스 번호 유효성 검사 (validateBonusNumber)', () => {
  // 테스트용 당첨 번호
  const winningNumbers = [1, 2, 3, 4, 5, 6];

  // 1. 성공 케이스
  test('유효한 보너스 번호가 입력되면, 해당 숫자를 반환한다.', () => {
    const input = '7';
    expect(Validation.validateBonusNumber(input, winningNumbers)).toBe(7);
  });

  // 2. 예외: 숫자가 아닌 경우
  test('숫자가 아닌 값이 입력되면 에러를 발생시킨다.', () => {
    const input = 'abc';
    expect(() => Validation.validateBonusNumber(input, winningNumbers)).toThrow(ERROR_MESSAGES.invalidBonusNumber);
  });

  // 3. 예외: 공백 또는 빈 문자열
  test('공백이나 빈 문자열이 입력되면 에러를 발생시킨다.', () => {
    const inputEmpty = '';
    const inputSpace = ' ';

    expect(() => Validation.validateBonusNumber(inputEmpty, winningNumbers)).toThrow(ERROR_MESSAGES.invalidBonusNumber);
    expect(() => Validation.validateBonusNumber(inputSpace, winningNumbers)).toThrow(ERROR_MESSAGES.invalidBonusNumber);
  });

  // 4. 예외: 번호가 1~45 범위를 벗어난 경우
  test('번호가 1~45 범위를 벗어나면 에러를 발생시킨다.', () => {
    const inputOver = '46';
    const inputUnder = '0';

    expect(() => Validation.validateBonusNumber(inputOver, winningNumbers)).toThrow(ERROR_MESSAGES.invalidBonusRange);
    expect(() => Validation.validateBonusNumber(inputUnder, winningNumbers)).toThrow(ERROR_MESSAGES.invalidBonusNumber); // 0은 invalidBonusNumber로 처리
  });

  // 5. 예외: 당첨 번호와 중복된 경우
  test('당첨 번호와 중복된 숫자가 입력되면 에러를 발생시킨다.', () => {
    const input = '6';
    expect(() => Validation.validateBonusNumber(input, winningNumbers)).toThrow(ERROR_MESSAGES.duplicateBonusNumber);
  });
});
