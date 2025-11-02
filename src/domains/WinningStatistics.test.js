import WinningStatistics from './WinningStatistics.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';
import RANK from '../constants/rank.js';

describe('WinningStatistics', () => {
  let statistics;
  const purchaseAmount = 1000;

  beforeEach(() => {
    statistics = new WinningStatistics(purchaseAmount);
  });

  describe('생성자', () => {
    test('구매 금액으로 통계 객체를 생성한다', () => {
      const counts = statistics.getWinningCounts();
      expect(counts.get(RANK.FIRST)).toBe(0);
      expect(counts.get(RANK.SECOND)).toBe(0);
      expect(counts.get(RANK.THIRD)).toBe(0);
      expect(counts.get(RANK.FOURTH)).toBe(0);
      expect(counts.get(RANK.FIFTH)).toBe(0);
      expect(statistics.getEarningRate()).toBe(0);
    });
  });

  describe('addResult 메서드', () => {
    test.each([
      { description: '6개 일치', matchCount: 6, bonus: false, rank: RANK.FIRST },
      {
        description: '5개 일치 및 보너스 일치',
        matchCount: 5,
        bonus: true,
        rank: RANK.SECOND,
      },
      {
        description: '5개 일치 및 보너스 불일치',
        matchCount: 5,
        bonus: false,
        rank: RANK.THIRD,
      },
      { description: '4개 일치', matchCount: 4, bonus: false, rank: RANK.FOURTH },
      { description: '3개 일치', matchCount: 3, bonus: false, rank: RANK.FIFTH },
    ])('$description 시 해당 등수 카운트가 증가한다', ({ matchCount, bonus, rank }) => {
      statistics.addResult(matchCount, bonus);

      expect(statistics.getWinningCounts().get(rank)).toBe(1);
    });

    test('2개 이하 일치 결과는 카운트되지 않는다', () => {
      statistics.addResult(2, false);
      statistics.addResult(1, false);
      statistics.addResult(0, false);

      const counts = statistics.getWinningCounts();
      expect(counts.get(RANK.FIRST)).toBe(0);
      expect(counts.get(RANK.SECOND)).toBe(0);
      expect(counts.get(RANK.THIRD)).toBe(0);
      expect(counts.get(RANK.FOURTH)).toBe(0);
      expect(counts.get(RANK.FIFTH)).toBe(0);
    });
  });

  describe('getEarningRate 메서드', () => {
    test('여러 당첨 결과를 추가하고 수익률을 계산한다', () => {
      const largePurchaseAmount = 10000;
      const largeAmountStatistics = new WinningStatistics(largePurchaseAmount);

      largeAmountStatistics.addResult(3, false);
      largeAmountStatistics.addResult(4, false);
      largeAmountStatistics.addResult(5, true);

      const expectedEarnings =
        LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT +
        LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT +
        LOTTO_CONFIG.SECOND_PRIZE_AMOUNT;
      const expectedRate = (expectedEarnings / 10000) * 100;
      expect(largeAmountStatistics.getEarningRate()).toBe(expectedRate);
    });
  });
});
