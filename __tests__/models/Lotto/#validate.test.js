import Lotto from '../../../src/Lotto';

describe('Lotto 클래스', () => {
  describe('#validate', () => {
    test('로또 번호가 유효하면 예외가 발생하지 않아야 한다.', () => {
      expect(() => new Lotto([1, 2, 3, 4, 5, 6])).not.toThrow();
    });

    test('로또 번호가 배열이 아니면 예외를 발생시켜야 한다.', () => {
      expect(() => new Lotto('1,2,3,4,5,6')).toThrow('[ERROR]');
    });

    test('로또 번호에 숫자가 아닌 값이 있으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 'A']);
      }).toThrow('[ERROR]');
    });

    test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 6, 7]);
      }).toThrow('[ERROR]');
    });

    test('로또 번호에 범위에 맞지 않는 숫자가 있으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 46]);
      }).toThrow('[ERROR]');
    });
  });
});
