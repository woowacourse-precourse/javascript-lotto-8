import ResultCalculator from "../src/domain/ResultCalculator.js";
import { PRIZE_TABLE } from "../src/utils/Constants.js";

describe("ResultCalculator 테스트", () => {
  describe("tally() - 당첨 결과 계산", () => {
    test("3개 일치 시 5등(3개 일치)로 카운트", () => {
      const tickets = [
        { numbers: [1, 2, 3, 10, 20, 30] },
        { numbers: [5, 6, 7, 8, 9, 10] },
      ];
      const winning = [1, 2, 3, 4, 5, 6];
      const bonus = 7;

      const result = ResultCalculator.tally(tickets, winning, bonus);

      expect(result[3]).toBe(1); 
      expect(result[4]).toBe(0);
      expect(result[5]).toBe(0);
      expect(result[5.5]).toBe(0);
      expect(result[6]).toBe(0);
    });

    test("5개 + 보너스 번호 일치 시 2등으로 카운트", () => {
      const tickets = [{ numbers: [1, 2, 3, 4, 5, 7] }]; 
      const winning = [1, 2, 3, 4, 5, 6];
      const bonus = 7;

      const result = ResultCalculator.tally(tickets, winning, bonus);

      expect(result[5.5]).toBe(1); 
      expect(result[5]).toBe(0);
      expect(result[6]).toBe(0);
    });

    test("6개 일치 시 1등으로 카운트", () => {
      const tickets = [{ numbers: [1, 2, 3, 4, 5, 6] }];
      const winning = [1, 2, 3, 4, 5, 6];
      const bonus = 7;

      const result = ResultCalculator.tally(tickets, winning, bonus);

      expect(result[6]).toBe(1);
    });

    test("일치 개수가 3 미만이면 등수에 포함되지 않음", () => {
      const tickets = [{ numbers: [10, 20, 30, 40, 41, 42] }];
      const winning = [1, 2, 3, 4, 5, 6];
      const bonus = 7;

      const result = ResultCalculator.tally(tickets, winning, bonus);

      expect(result[3]).toBe(0);
      expect(result[4]).toBe(0);
      expect(result[5]).toBe(0);
      expect(result[5.5]).toBe(0);
      expect(result[6]).toBe(0);
    });
  });

  describe("totalPrize() - 총 상금 계산", () => {
    test("등수별 개수에 따라 총 상금 합계 계산", () => {
      const tally = {
        3: 2, 
        4: 1, 
        5: 0,
        5.5: 1,
        6: 0,
      };

      const total = ResultCalculator.totalPrize(tally);

      const expected =
        2 * PRIZE_TABLE[3].amount +
        1 * PRIZE_TABLE[4].amount +
        1 * PRIZE_TABLE[5.5].amount;

      expect(total).toBe(expected);
    });

    test("모든 등수가 0개일 경우 총 상금은 0", () => {
      const tally = { 3: 0, 4: 0, 5: 0, 5.5: 0, 6: 0 };
      const total = ResultCalculator.totalPrize(tally);
      expect(total).toBe(0);
    });
  });
});
