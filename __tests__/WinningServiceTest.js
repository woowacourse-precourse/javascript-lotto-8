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
});
