import LottoResult from "../src/LottoResult.js";

describe("LottoResult 클래스", () => {
  test("등수별 개수를 올바르게 집계한다", () => {
    const result = new LottoResult();
    result.add(1);
    result.add(2);
    result.add(2);
    result.add(5);
    result.add(0); // 꽝은 무시

    const stats = result.getStatistics();

    expect(stats.get(1)).toBe(1);
    expect(stats.get(2)).toBe(2);
    expect(stats.get(3)).toBe(0);
    expect(stats.get(4)).toBe(0);
    expect(stats.get(5)).toBe(1);
  });

  test("총 당첨 금액을 정확히 계산한다", () => {
    const result = new LottoResult();
    result.add(1); // 2,000,000,000
    result.add(3); // 1,500,000
    result.add(4); // 50,000
    result.add(5); // 5,000

    expect(result.getTotalPrize()).toBe(2001555000);
  });

  test("수익률을 소수점 1자리로 반환한다", () => {
    const result = new LottoResult();
    result.add(5); // 5,000원

    expect(result.calculateProfitRate(10000)).toBe("50.0");
  });
});
