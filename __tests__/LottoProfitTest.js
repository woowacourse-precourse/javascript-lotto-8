import LottoProfit from "../src/LottoProfit.js";
import LottoRank from "../src/LottoRank.js";

describe("LottoProfit 단위 테스트", () => {
  describe("calculateTotalPrize", () => {
    test("총 당첨 금액을 계산한다.", () => {
      const ranks = [
        LottoRank.FIFTH,
        LottoRank.FIFTH,
        LottoRank.FOURTH,
      ];

      const result = LottoProfit.calculateTotalPrize(ranks);

      expect(result).toBe(60000);
    });

    test("당첨이 없으면 0을 반환한다.", () => {
      const ranks = [];

      const result = LottoProfit.calculateTotalPrize(ranks);

      expect(result).toBe(0);
    });

    test("1등 당첨 금액을 계산한다.", () => {
      const ranks = [LottoRank.FIRST];

      const result = LottoProfit.calculateTotalPrize(ranks);

      expect(result).toBe(2000000000);
    });
  });

  describe("calculateProfitRate", () => {
    test("수익률을 계산한다.", () => {
      const totalPrize = 5000;
      const purchaseAmount = 8000;

      const result = LottoProfit.calculateProfitRate(totalPrize, purchaseAmount);

      expect(result).toBe(62.5);
    });

    test("수익률을 소수점 첫째 자리까지 반올림한다.", () => {
      const totalPrize = 1000;
      const purchaseAmount = 3000;

      const result = LottoProfit.calculateProfitRate(totalPrize, purchaseAmount);

      expect(result).toBe(33.3);
    });
  });

  describe("formatProfitRate", () => {
    test("수익률을 소수점 첫째 자리까지 포맷팅한다.", () => {
      const result = LottoProfit.formatProfitRate(62.5);

      expect(result).toBe("62.5");
    });
  });
});

