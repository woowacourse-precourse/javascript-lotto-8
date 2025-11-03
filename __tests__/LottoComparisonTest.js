import Lotto from "../src/Lotto.js";

describe("Lotto 비교 기능 테스트", () => {
  describe("countMatchingNumbers", () => {
    test("일치하는 번호가 없으면 0을 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const winningNumbers = [7, 8, 9, 10, 11, 12];

      const result = lotto.countMatchingNumbers(winningNumbers);

      expect(result).toBe(0);
    });

    test("일부 번호만 일치할 때 올바른 개수를 반환한다.", () => {
      const lotto = new Lotto([8, 21, 23, 41, 42, 43]);
      const winningNumbers = [1, 2, 3, 8, 21, 23];

      const result = lotto.countMatchingNumbers(winningNumbers);

      expect(result).toBe(3);
    });
  });

  describe("hasBonusNumber", () => {
    test("보너스 번호가 포함되어 있으면 true를 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const bonusNumber = 6;

      const result = lotto.hasBonusNumber(bonusNumber);

      expect(result).toBe(true);
    });

    test("보너스 번호가 포함되어 있지 않으면 false를 반환한다.", () => {
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const bonusNumber = 7;

      const result = lotto.hasBonusNumber(bonusNumber);

      expect(result).toBe(false);
    });
  });
});

