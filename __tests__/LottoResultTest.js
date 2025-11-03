import { Result, Draw, Lotto } from "../src/models/index.js";

describe("Result 테스트", () => {
  describe("getRank", () => {
    let result;

    beforeEach(() => {
      const lottos = [];
      const draw = new Draw([1, 2, 3, 4, 5, 6], 7);
      result = new Result(lottos, draw);
    });

    test("6개 일치 시 1등을 반환한다", () => {
      expect(result.getRank(6, false)).toBe(1);
    });

    test("5개 일치 + 보너스 번호 일치 시 2등을 반환한다", () => {
      expect(result.getRank(5, true)).toBe(2);
    });

    test("5개 일치 + 보너스 번호 불일치 시 3등을 반환한다", () => {
      expect(result.getRank(5, false)).toBe(3);
    });

    test("4개 일치 시 4등을 반환한다", () => {
      expect(result.getRank(4, false)).toBe(4);
    });

    test("3개 일치 시 5등을 반환한다", () => {
      expect(result.getRank(3, false)).toBe(5);
    });

    test("2개 이하 일치 시 null을 반환한다", () => {
      expect(result.getRank(2, false)).toBeNull();
      expect(result.getRank(2, true)).toBeNull();
      expect(result.getRank(1, false)).toBeNull();
      expect(result.getRank(0, false)).toBeNull();
    });
  });

  describe("getReturnRate", () => {
    test("소숫점이 있는 경우 둘째자리에서 반올림한다", () => {
      const lottos4 = [new Lotto([1, 2, 3, 4, 10, 20])];
      const draw4 = new Draw([1, 2, 3, 4, 5, 6], 7);
      const result4 = new Result(lottos4, draw4);
      expect(result4.getReturnRate(1215000)).toBe(4.12);
    });
  });
});
