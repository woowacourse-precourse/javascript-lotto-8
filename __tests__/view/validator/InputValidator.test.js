import InputValidator from '../../../src/view/validator/InputValidator.js';

describe('InputValidator 입력 검증 클래스', () => {
  describe('validateNotEmpty 메서드는', () => {
    test('빈 문자열에 대해 에러를 발생시킨다.', () => {
      // given
      const emptyInput = '';

      // when & then
      expect(() => InputValidator.validateNotEmpty(emptyInput)).toThrow(
        '[ERROR] 입력값이 비어있습니다.'
      );
    });

    test('공백만 있는 문자열에 대해 에러를 발생시킨다.', () => {
      // given
      const whitespaceInput = '   ';

      // when & then
      expect(() => InputValidator.validateNotEmpty(whitespaceInput)).toThrow(
        '[ERROR] 입력값이 비어있습니다.'
      );
    });

    test('유효한 문자열을 허용한다.', () => {
      // given
      const validInput = '8000';

      // when & then
      expect(() => InputValidator.validateNotEmpty(validInput)).not.toThrow();
    });
  });

  describe('validateNumeric 메서드는', () => {
    test('숫자로 변환 가능한 값을 허용한다.', () => {
      // given
      const numericValue = 8000;

      // when & then
      expect(() => InputValidator.validateNumeric(numericValue)).not.toThrow();
    });

    test('NaN에 대해 에러를 발생시킨다.', () => {
      // given
      const nanValue = NaN;

      // when & then
      expect(() => InputValidator.validateNumeric(nanValue)).toThrow(
        '[ERROR] 숫자를 입력해주세요.'
      );
    });
  });

  describe('validatePurchaseAmount 메서드는', () => {
    test('1,000원 단위인 경우 허용한다.', () => {
      // given
      const validAmount = '8000';

      // when & then
      expect(() =>
        InputValidator.validatePurchaseAmount(validAmount)
      ).not.toThrow();
    });

    test('1,000원 미만인 경우 예외가 발생한다.', () => {
      // given
      const smallAmount = '500';

      // when & then
      expect(() => InputValidator.validatePurchaseAmount(smallAmount)).toThrow(
        '[ERROR] 구입 금액은 최소 1,000원 이상이어야 합니다.'
      );
    });

    test('1,000원 단위가 아닌 경우 예외가 발생한다.', () => {
      // given
      const invalidAmount = '8500';

      // when & then
      expect(() =>
        InputValidator.validatePurchaseAmount(invalidAmount)
      ).toThrow('[ERROR] 구입 금액은 1,000원 단위로 입력해주세요.');
    });

    test('빈 문자열인 경우 예외가 발생한다.', () => {
      // given
      const emptyAmount = '';

      // when & then
      expect(() => InputValidator.validatePurchaseAmount(emptyAmount)).toThrow(
        '[ERROR] 입력값이 비어있습니다.'
      );
    });

    test('숫자가 아닌 경우 예외가 발생한다.', () => {
      // given
      const nonNumericAmount = 'abc';

      // when & then
      expect(() =>
        InputValidator.validatePurchaseAmount(nonNumericAmount)
      ).toThrow('[ERROR] 숫자를 입력해주세요.');
    });
  });

  describe('validateWinningNumbersFormat 메서드는', () => {
    test('6개의 번호인 경우 허용한다.', () => {
      // given
      const validNumbers = ['1', '2', '3', '4', '5', '6'];

      // when & then
      expect(() =>
        InputValidator.validateWinningNumbersFormat(validNumbers)
      ).not.toThrow();
    });

    test('6개가 아닌 경우 예외가 발생한다.', () => {
      // given
      const invalidNumbers = ['1', '2', '3', '4', '5'];

      // when & then
      expect(() =>
        InputValidator.validateWinningNumbersFormat(invalidNumbers)
      ).toThrow('[ERROR] 당첨 번호는 6개여야 합니다.');
    });

    test('배열이 아닌 경우 예외가 발생한다.', () => {
      // given
      const invalidInput = '1,2,3,4,5,6';

      // when & then
      expect(() =>
        InputValidator.validateWinningNumbersFormat(invalidInput)
      ).toThrow('[ERROR] 당첨 번호 형식이 올바르지 않습니다.');
    });

    test('빈 문자열이 포함된 경우 예외가 발생한다.', () => {
      // given
      const numbersWithEmpty = ['1', '2', '', '4', '5', '6'];

      // when & then
      expect(() =>
        InputValidator.validateWinningNumbersFormat(numbersWithEmpty)
      ).toThrow('[ERROR] 입력값이 비어있습니다.');
    });
  });

  describe('validateBonusNumberFormat 메서드는', () => {
    test('유효한 보너스 번호를 허용한다.', () => {
      // given
      const validBonus = '7';

      // when & then
      expect(() =>
        InputValidator.validateBonusNumberFormat(validBonus)
      ).not.toThrow();
    });

    test('빈 문자열인 경우 예외가 발생한다.', () => {
      // given
      const emptyBonus = '';

      // when & then
      expect(() =>
        InputValidator.validateBonusNumberFormat(emptyBonus)
      ).toThrow('[ERROR] 입력값이 비어있습니다.');
    });

    test('숫자가 아닌 경우 예외가 발생한다.', () => {
      // given
      const nonNumericBonus = 'abc';

      // when & then
      expect(() =>
        InputValidator.validateBonusNumberFormat(nonNumericBonus)
      ).toThrow('[ERROR] 숫자를 입력해주세요.');
    });
  });
});
