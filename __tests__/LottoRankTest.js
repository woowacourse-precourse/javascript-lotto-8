import LottoRank from "../src/LottoRank.js";

describe("LottoRank 단위 테스트", () => {
  describe("determineRank", () => {
    test("6개 일치하면 1등을 반환한다.", () => {
      const result = LottoRank.determineRank(6, false);

      expect(result).toBe(LottoRank.FIRST);
    });

    test("5개 일치하고 보너스가 있으면 2등을 반환한다.", () => {
      const result = LottoRank.determineRank(5, true);

      expect(result).toBe(LottoRank.SECOND);
    });

    test("5개 일치하고 보너스가 없으면 3등을 반환한다.", () => {
      const result = LottoRank.determineRank(5, false);

      expect(result).toBe(LottoRank.THIRD);
    });

    test("4개 일치하면 4등을 반환한다.", () => {
      const result = LottoRank.determineRank(4, false);

      expect(result).toBe(LottoRank.FOURTH);
    });

    test("3개 일치하면 5등을 반환한다.", () => {
      const result = LottoRank.determineRank(3, false);

      expect(result).toBe(LottoRank.FIFTH);
    });

    test("3개 미만이면 null을 반환한다.", () => {
      const result = LottoRank.determineRank(2, false);

      expect(result).toBeNull();
    });

    test("4개 일치하고 보너스가 있어도 4등을 반환한다.", () => {
      const result = LottoRank.determineRank(4, true);

      expect(result).toBe(LottoRank.FOURTH);
    });
  });

  describe("getRankDescription", () => {
    test("1등 설명을 반환한다.", () => {
      const result = LottoRank.getRankDescription(LottoRank.FIRST);

      expect(result).toBe("6개 일치");
    });

    test("2등 설명을 반환한다.", () => {
      const result = LottoRank.getRankDescription(LottoRank.SECOND);

      expect(result).toBe("5개 일치, 보너스 볼 일치");
    });

    test("3등 설명을 반환한다.", () => {
      const result = LottoRank.getRankDescription(LottoRank.THIRD);

      expect(result).toBe("5개 일치");
    });

    test("4등 설명을 반환한다.", () => {
      const result = LottoRank.getRankDescription(LottoRank.FOURTH);

      expect(result).toBe("4개 일치");
    });

    test("5등 설명을 반환한다.", () => {
      const result = LottoRank.getRankDescription(LottoRank.FIFTH);

      expect(result).toBe("3개 일치");
    });
  });

  describe("formatPrize", () => {
    test("상금을 포맷팅한다.", () => {
      const result = LottoRank.formatPrize(2000000000);

      expect(result).toBe("2,000,000,000");
    });
  });
});

