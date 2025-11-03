import WinningService from "../src/WinningService.js";

describe("WinningService 클래스 테스트", () => {
  describe("calculateWinningResults 메서드 테스트", () => {
    test("로또 리스트와 당첨 번호, 보너스 번호를 입력받아 당첨 결과를 반환한다.", () => {
      const boughtLottos = [
        [1, 2, 3, 4, 5, 6],
        [7, 8, 9, 10, 11, 12],
        [1, 2, 3, 7, 8, 9],
        [1, 2, 3, 4, 7, 8],
        [1, 2, 3, 4, 5, 7],
      ];
      const winningNumbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 7;

      const expectedResults = {
        3: 1,
        4: 1,
        "5+bonus": 1,
        5: 0,
        6: 1,
      };

      const winningResults = WinningService.calculateWinningResults(
        boughtLottos,
        winningNumbers,
        bonusNumber,
      );

      expect(winningResults).toEqual(expectedResults);
    });
  });

  describe("getMatchCount 메서드 테스트", () => {
    test("로또 번호와 당첨 번호를 입력받아 일치하는 번호의 개수를 반환한다.", () => {
      const lotto = [1, 2, 3, 4, 5, 6];
      const winningNumbers = [4, 5, 6, 7, 8, 9];

      const matchCount = WinningService.getMatchedCount(lotto, winningNumbers);

      expect(matchCount).toBe(3);
    });
  });

  describe("checkBonusNumber 메서드 테스트", () => {
    test("로또 번호와 보너스 번호를 입력받아 보너스 번호가 일치하는지 여부를 반환한다.", () => {
      const lotto = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 6;

      const isMatched = WinningService.checkIsMatchedBonus(lotto, bonusNumber);

      expect(isMatched).toBe(true);
    });
  });

  describe("calculateEarningRate 메서드 테스트", () => {
    test("당첨 결과와 구매 금액을 입력받아 수익률을 반환한다.", () => {
      const winningResults = {
        3: 2,
        4: 1,
        "5+bonus": 0,
        5: 1,
        6: 0,
      };
      const purchaseAmount = 8000;

      const earningRate = WinningService.calculateEarningRate(
        winningResults,
        purchaseAmount,
      );

      expect(earningRate).toBe(19500);
    });
    test("수익률은 반올림하여 소수점 둘째 자리까지 반환한다.", () => {
      const winningResults = {
        3: 1,
        4: 0,
        "5+bonus": 0,
        5: 0,
        6: 1,
      };
      const purchaseAmount = 15000;

      const earningRate = WinningService.calculateEarningRate(
        winningResults,
        purchaseAmount,
      );

      expect(earningRate).toBe(13333366.67);
    });
  });
});
