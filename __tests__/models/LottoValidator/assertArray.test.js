import LottoValidator from '../../../src/models/LottoValidator';

const createArrayOfArrays = (n) => {
  return Array.from({ length: n }, (_, index) => [index + 1]);
};

describe('LottoValidator 클래스', () => {
  describe('assertArray', () => {
    test('입력값이 배열이면 예외가 발생하지 않아야 한다.', () => {
      expect(() => LottoValidator.assertArray([1, 2, 3])).not.toThrow();
    });

    test('입력값이 배열이 아니면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertArray('1,2,3')).toThrow('[ERROR]');
    });
  });

  describe('assertLength', () => {
    test('입력 배열의 길이가 6이면 예외가 발생하지 않아야 한다.', () => {
      expect(() =>
        LottoValidator.assertLength([1, 2, 3, 4, 5, 6])
      ).not.toThrow();
    });

    test('입력 배열의 길이가 6이 아니면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertLength([1, 2, 3, 4, 5])).toThrow(
        '[ERROR]'
      );
    });
  });

  describe('assertNumbers', () => {
    test('입력 배열이 조건에 맞는 경우 예외가 발생하지 않아야 한다.', () => {
      expect(() =>
        LottoValidator.assertNumbers([1, 2, 3, 4, 5, 6])
      ).not.toThrow();
    });

    test('입력 배열의 원소 중 숫자가 아닌 값이 있으면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertNumbers([1, 2, 3, 4, 5, 'A'])).toThrow(
        '[ERROR]'
      );
    });

    test('입력 배열의 원소 중 범위에 맞지 않는 값이 있으면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertNumbers([1, 2, 3, 4, 5, 46])).toThrow(
        '[ERROR]'
      );
    });

    test('입력 배열의 원소 중 중복된 값이 있으면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertNumbers([1, 2, 3, 4, 5, 5])).toThrow(
        '[ERROR]'
      );
    });
  });

  describe('assertInteger', () => {
    test('입력값이 숫자이면 예외가 발생하지 않아야 한다.', () => {
      expect(() => LottoValidator.assertInteger(1)).not.toThrow();
    });

    test('입력값이 숫자가 아니면 예외가 발생해야 한다.', () => {
      expect(() => LottoValidator.assertInteger('A')).toThrow('[ERROR]');
    });
  });

  describe('assertRange', () => {
    test.each(createArrayOfArrays(45))(
      '입력값이 1~45 범위에 있으면 예외가 발생하지 않아야 한다.',
      (number) => {
        expect(() => LottoValidator.assertRange(number)).not.toThrow();
      }
    );

    test.each([[0], [46]])(
      '입력값이 1~45 범위를 벗어나면 예외가 발생해야 한다.',
      (number) => {
        expect(() => LottoValidator.assertRange(number)).toThrow('[ERROR]');
      }
    );
  });

  describe('assertNoDuplicate', () => {
    test('입력 배열에 중복된 값이 없으면 예외가 발생하지 않아야 한다.', () => {
      expect(() =>
        LottoValidator.assertNoDuplicate([1, 2, 3, 4, 5, 6])
      ).not.toThrow();
    });

    test('입력 배열에 중복된 값이 있으면 예외가 발생해야 한다.', () => {
      expect(() =>
        LottoValidator.assertNoDuplicate([1, 2, 3, 4, 5, 5])
      ).toThrow('[ERROR]');
    });
  });
});
