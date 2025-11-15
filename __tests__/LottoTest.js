import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow("[ERROR]");
  });

  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR]");
  });

  test('로또 번호의 개수가 6개 미만이면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow('[ERROR]');
  });

  test('로또 번호에 1~45 범위를 벗어난 숫자가 있으면 예외가 발생한다.', () => {
    // 45보다 큰 경우
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 46]);
    }).toThrow('[ERROR]');

    // 1보다 작은 경우
    expect(() => {
      new Lotto([0, 2, 3, 4, 5, 6]);
    }).toThrow('[ERROR]');
  });

  test('로또 번호에 숫자가 아닌 값이 포함되면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, NaN]);
    }).toThrow('[ERROR]');
  });

  test('유효한 로또 번호(6개, 범위 내, 중복 없음)는 예외를 발생시키지 않는다.', () => {
    expect(() => {
      new Lotto([1, 8, 11, 31, 41, 42]);
    }).not.toThrow();
  });
});

describe('Lotto 클래스 인스턴스 메서드 (당첨 확인)', () => {
  let lotto;

  beforeEach(() => {
    lotto = new Lotto([1, 2, 3, 4, 5, 6]);
  });

  describe('match(winningNumbers)', () => {
    test('당첨 번호와 6개 일치하면 6을 반환한다.', () => {
      // given
      const winningNumbers = [1, 2, 3, 4, 5, 6];

      // when & then
      expect(lotto.match(winningNumbers)).toBe(6);
    });

    test('당첨 번호와 3개 일치하면 3을 반환한다.', () => {
      // given
      const winningNumbers = [1, 2, 3, 7, 8, 9];

      // when & then
      expect(lotto.match(winningNumbers)).toBe(3);
    });

    test('당첨 번호와 0개 일치하면 0을 반환한다.', () => {
      // given
      const winningNumbers = [7, 8, 9, 10, 11, 12];
      
      // when & then
      expect(lotto.match(winningNumbers)).toBe(0);
    });
  });

  describe('hasBonus(bonusNumber)', () => {
    test('로또 번호에 보너스 번호가 포함되어 있으면 true를 반환한다.', () => {
      // given
      const bonusNumber = 6;
      // when & then
      expect(lotto.hasBonus(bonusNumber)).toBe(true);
    });

    test('로또 번호에 보너스 번호가 포함되어 있지 않으면 false를 반환한다.', () => {
      // given
      const bonusNumber = 7;
      // when & then
      expect(lotto.hasBonus(bonusNumber)).toBe(false);
    });
  });
});