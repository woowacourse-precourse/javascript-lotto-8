import Lotto from '../../src/domain/Lotto.js';

describe('로또 클래스 테스트', () => {
  test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow('[ERROR]');
  });

  test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow('[ERROR]');
  });

  describe('추가 검증 테스트', () => {
    test('로또 번호가 6개보다 적으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5]);
      }).toThrow('[ERROR] 로또 번호는 6개여야 합니다.');
    });

    test('로또 번호가 범위(1~45)를 벗어나면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([0, 1, 2, 3, 4, 5]);
      }).toThrow('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');

      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 46]);
      }).toThrow('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    });

    test('정수가 아닌 숫자가 있으면 예외가 발생한다.', () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 5.5]);
      }).toThrow('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    });
  });

  describe('정렬 기능', () => {
    test('번호를 오름차순으로 정렬한다.', () => {
      // given
      const lotto = new Lotto([8, 21, 23, 41, 42, 43]);

      // when & then
      expect(lotto.numbers).toEqual([8, 21, 23, 41, 42, 43]);
    });
  });

  describe('numbers getter는', () => {
    test('로또 번호를 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

      // when & then
      expect(lotto.numbers).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('외부에서 수정할 수 없는 복사본을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

      // when
      const numbers = lotto.numbers;
      numbers.push(7);

      // then
      expect(lotto.numbers).toEqual([1, 2, 3, 4, 5, 6]);
      expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });
  });

  test('유효한 로또 번호로 생성할 수 있다.', () => {
    // given
    const lotto = new Lotto([1, 5, 10, 15, 20, 30]);

    // when & then
    expect(lotto.numbers).toEqual([1, 5, 10, 15, 20, 30]);
  });
});
