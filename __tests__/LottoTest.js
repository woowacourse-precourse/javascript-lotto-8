import Lotto from '../src/models/Lotto.js';

describe('로또 클래스 테스트', () => {
  describe('로또 번호 개수 검증', () => {
    test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 6, 7]);
      }).toThrow('[ERROR]');
    });

    test('로또 번호의 개수가 6개 미만이면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5]);
      }).toThrow('[ERROR]');
    });
  });

  describe('로또 번호 중복 검증', () => {
    test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 5]);
      }).toThrow('[ERROR]');
    });
  });

  describe('로또 번호 범위 검증', () => {
    test('로또 번호가 1보다 작으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([0, 1, 2, 3, 4, 5]);
      }).toThrow('[ERROR]');
    });

    test('로또 번호가 45보다 크면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 46]);
      }).toThrow('[ERROR]');
    });

    test('로또 번호가 음수이면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([-1, 2, 3, 4, 5, 6]);
      }).toThrow('[ERROR]');
    });
  });

  describe('로또 번호 타입 검증', () => {
    test('로또 번호가 숫자가 아니면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, '6']);
      }).toThrow('[ERROR]');
    });

    test('로또 번호에 NaN이 있으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, NaN]);
      }).toThrow('[ERROR]');
    });
  });

  describe('로또 번호 정렬', () => {
    test('로또 번호는 오름차순으로 정렬된다.', () => {
      const lotto = new Lotto([6, 5, 4, 3, 2, 1]);

      expect(lotto.numbers).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  describe('정상적인 로또 생성', () => {
    test('유효한 로또 번호 6개로 로또를 생성한다.', () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

      expect(lotto.numbers).toHaveLength(6);
      expect(lotto.numbers).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('최소값과 최대값을 포함한 로또를 생성한다.', () => {
      const lotto = new Lotto([1, 2, 3, 43, 44, 45]);

      expect(lotto.numbers).toEqual([1, 2, 3, 43, 44, 45]);
    });
  });
});
