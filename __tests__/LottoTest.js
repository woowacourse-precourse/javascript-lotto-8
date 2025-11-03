import Lotto from "../src/Lotto";
describe("로또 클래스 예외 테스트", () => {
  test("로또 번호가 배열이 아니면 예외가 발생합니다.", () => {
    expect(() => {
      new Lotto("invalid");
    }).toThrow("[ERROR]");
  });
  test("로또 번호가 6개가 아니면 예외가 발생합니다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow("[ERROR]");
  });
  test("로또 번호가 정수가 아니면 예외가 발생합니다", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, "six"]);
    }).toThrow("[ERROR]");
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6.5]);
    }).toThrow("[ERROR]");
  });
  test("로또 번호가 1~45 범위가 아니면 예외가 발생합니다.", () => {
    expect(() => {
      new Lotto([0, 2, 3, 4, 5, 6]);
    }).toThrow("[ERROR]");
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 46]);
    }).toThrow("[ERROR]");
  });
  test("로또 번호에 중복된 숫자가 있으면 예외가 발생합니다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR]");
  });
  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR]");
  });

  describe("로또 번호 매칭 기능 테스트", () => {
    test("로또 번호 매칭 기능이 정상 동작한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const winningNumbers = [4, 5, 6, 7, 8, 9];
      const matchCount = lotto.matchCount(winningNumbers);
      expect(matchCount).toBe(3);
    });

    test("보너스 번호 포함 여부 확인 기능이 정상 동작한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const bonusNumber = 6;
      expect(lotto.hasBonus(bonusNumber)).toBe(true);
      const nonBonusNumber = 10;
      expect(lotto.hasBonus(nonBonusNumber)).toBe(false);
    });
  });
});
