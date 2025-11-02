import WinningStatistics from './WinningStatistics.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';

describe('WinningStatistics', () => {
  describe('생성자', () => {
    test('구매 금액으로 통계 객체를 생성한다', () => {
      const purchaseAmount = 1000;

      const statistics = new WinningStatistics(purchaseAmount);

      expect(statistics.getWinningCounts()).toEqual([0, 0, 0, 0, 0]);
      expect(statistics.getEarningRate()).toBe(0);
    });
  });

  describe('addResult 메서드', () => {
    test('6개 일치 결과를 추가하면 1등 카운트가 증가한다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(6, false);

      expect(statistics.getWinningCounts()[0]).toBe(1);
    });

    test('5개 일치와 보너스 볼 일치 결과를 추가하면 2등 카운트가 증가한다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(5, true);

      expect(statistics.getWinningCounts()[1]).toBe(1);
    });

    test('5개 일치 결과를 추가하면 3등 카운트가 증가한다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(5, false);

      expect(statistics.getWinningCounts()[2]).toBe(1);
    });

    test('4개 일치 결과를 추가하면 4등 카운트가 증가한다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(4, false);

      expect(statistics.getWinningCounts()[3]).toBe(1);
    });

    test('3개 일치 결과를 추가하면 5등 카운트가 증가한다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(3, false);

      expect(statistics.getWinningCounts()[4]).toBe(1);
    });

    test('2개 이하 일치 결과는 카운트되지 않는다', () => {
      const purchaseAmount = 1000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(2, false);
      statistics.addResult(1, false);
      statistics.addResult(0, false);

      expect(statistics.getWinningCounts()).toEqual([0, 0, 0, 0, 0]);
    });
  });

  describe('getEarningRate 메서드', () => {
    test('여러 당첨 결과를 추가하고 수익률을 계산한다', () => {
      const purchaseAmount = 10000;
      const statistics = new WinningStatistics(purchaseAmount);

      statistics.addResult(3, false);
      statistics.addResult(4, false);
      statistics.addResult(5, true);

      const expectedEarnings =
        LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT +
        LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT +
        LOTTO_CONFIG.SECOND_PRIZE_AMOUNT;
      const expectedRate = (expectedEarnings / purchaseAmount) * 100;
      expect(statistics.getEarningRate()).toBe(expectedRate);
    });
  });
});
