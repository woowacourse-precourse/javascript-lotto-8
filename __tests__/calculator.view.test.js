import { calculateTotalPrize, calculateYieldPercentage } from "../src/service/calculator.js";
import { formatPurchase } from "../src/view/formatPurchase.js";
import { formatStatistics } from "../src/view/formatStatistics.js";
import { formatYield } from "../src/view/formatYield.js";
import Lotto from "../src/Lotto.js";
import { PRIZES } from "../src/service/matcher.js";

describe("calculator & view", () => {
  test("총 상금/수익률 계산 (반올림 1자리)", () => {
    const stats = {
      counts: { result1: 0, result2: 0, result3: 0, result4: 1, result5: 2 },
      prizes: PRIZES,
    };
    const total = calculateTotalPrize(stats);
    expect(total).toBe(60000);

    const yieldPct = calculateYieldPercentage(stats, 7000);
    expect(yieldPct).toBe(857.1);
  });

  test("formatPurchase: 구매 내역 출력", () => {
    const tickets = [new Lotto([6,5,4,3,2,1]), new Lotto([10,9,8,7,6,5])];
    const out = formatPurchase(tickets).split("\n");
    expect(out[0]).toBe("2개를 구매했습니다.");
    expect(out[1]).toMatch(/^\[\d+(, \d+){5}\] $/);
  });

  test("formatStatistics & formatYield", () => {
    const stats = {
      counts: { result1: 0, result2: 0, result3: 0, result4: 0, result5: 3 },
      prizes: PRIZES,
    };
    const text = formatStatistics(stats);
    expect(text).toContain("당첨 통계");
    expect(text).toContain("3개 일치 (5,000원) - 3개");
    expect(formatYield(62.5)).toBe("총 수익률은 62.5%입니다.");
  });
});