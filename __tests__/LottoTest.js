import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  describe("로또 번호 생성 테스트", () => {
    test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 6, 7]);
      }).toThrow("[ERROR]");
    });

    test("로또 번호의 개수가 6개 미만이면 예외가 발생한다.", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });

    test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 5]);
      }).toThrow("[ERROR]");
    });

    test("로또 번호가 1보다 작으면 예외가 발생한다.", () => {
      expect(() => {
        new Lotto([0, 1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });

    test("로또 번호가 45보다 크면 예외가 발생한다.", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 46]);
      }).toThrow("[ERROR]");
    });

    test("유효한 로또 번호로 로또 객체가 생성된다.", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 6]);
      }).not.toThrow();
    });
  });

  describe("로또 번호 조회 테스트", () => {
    test("getNumbers()로 로또 번호를 조회할 수 있다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test("로또 번호는 자동으로 정렬된다.", () => {
      const lotto = new Lotto([6, 3, 1, 5, 2, 4]);
      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test("toString()으로 로또 번호를 문자열로 변환할 수 있다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.toString()).toBe("[1, 2, 3, 4, 5, 6]");
    });
  });

  describe("당첨 번호 비교 테스트", () => {
    test("countMatches()로 일치하는 번호 개수를 계산할 수 있다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.countMatches([1, 2, 3, 7, 8, 9])).toBe(3);
    });

    test("일치하는 번호가 없으면 0을 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.countMatches([7, 8, 9, 10, 11, 12])).toBe(0);
    });

    test("모든 번호가 일치하면 6을 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.countMatches([1, 2, 3, 4, 5, 6])).toBe(6);
    });

    test("hasNumber()로 특정 번호 포함 여부를 확인할 수 있다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.hasNumber(3)).toBe(true);
    });

    test("포함되지 않은 번호는 false를 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lotto.hasNumber(7)).toBe(false);
    });
  });
});
