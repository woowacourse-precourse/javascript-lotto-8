import Lotto from '../src/model/Lotto.js';
import ResultCalculator from '../src/service/ResultCalculator.js';

describe('집계/수익률', () => {
  const win = [1, 2, 3, 4, 5, 6], bonus = 7;
  const tickets = [
    new Lotto([1, 2, 3, 4, 5, 6]), new Lotto([1, 2, 3, 4, 5, 7]),
    new Lotto([1, 2, 3, 4, 5, 8]), new Lotto([1, 2, 3, 4, 10, 11]),
    new Lotto([1, 2, 3, 10, 12, 13])
  ];

  test('등수별 개수 집계', () => {
    const stats = ResultCalculator.aggregate(tickets, win, bonus);
    expect(stats.FIRST).toBe(1);
    expect(stats.SECOND).toBe(1);
    expect(stats.THIRD).toBe(1);
    expect(stats.FOURTH).toBe(1);
    expect(stats.FIFTH).toBe(1);
  });

  test('수익률 계산', () => {
    const stats = {FIRST: 1, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 4};
    expect(ResultCalculator.profit(stats, 5)).toBeGreaterThan(0);
  });
});