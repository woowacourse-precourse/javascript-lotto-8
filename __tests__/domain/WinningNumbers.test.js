import WinningNumbers from '../../src/domain/WinningNumbers.js';

describe('WinningNumbers 도메인 클래스', () => {
  describe('생성자는', () => {
    test('보너스 번호가 범위(1~45)를 벗어나면 예외가 발생한다.', () => {
      expect(() => {
        new WinningNumbers([1, 2, 3, 4, 5, 6], 0);
      }).toThrow('[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.');
    });

    test('보너스 번호가 정수가 아니면 예외가 발생한다.', () => {
      expect(() => {
        new WinningNumbers([1, 2, 3, 4, 5, 6], 7.5);
      }).toThrow('[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.');
    });

    test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다.', () => {
      expect(() => {
        new WinningNumbers([1, 2, 3, 4, 5, 6], 6);
      }).toThrow('[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.');
    });

    test('유효한 당첨 번호와 보너스 번호로 생성할 수 있다.', () => {
      // given & when
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // then
      expect(winning.winningNumbers).toEqual([1, 2, 3, 4, 5, 6]);
      expect(winning.bonusNumber).toBe(7);
    });

    test('당첨 번호가 자동으로 오름차순 정렬된다.', () => {
      // given
      const winningNumbers = [20, 15, 10, 5, 1, 30];

      // when
      const winning = new WinningNumbers(winningNumbers, 45);

      // then
      expect(winning.winningNumbers).toEqual([1, 5, 10, 15, 20, 30]);
      expect(winning.bonusNumber).toBe(45);
    });
  });

  describe('winningNumbers getter는', () => {
    test('당첨 번호를 반환한다.', () => {
      // given
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const numbers = winning.winningNumbers;

      // then
      expect(numbers).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('외부에서 수정할 수 없는 복사본을 반환한다.', () => {
      // given
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const numbers = winning.winningNumbers;
      numbers.push(8);

      // then
      expect(winning.winningNumbers).toEqual([1, 2, 3, 4, 5, 6]);
      expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 8]);
    });
  });

  describe('bonusNumber getter는', () => {
    test('보너스 번호를 반환한다.', () => {
      // given
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const bonus = winning.bonusNumber;

      // then
      expect(bonus).toBe(7);
    });
  });
});
