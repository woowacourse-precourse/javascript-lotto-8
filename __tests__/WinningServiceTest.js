import { RANK } from '../src/constants/lotto.js';
import Lotto from '../src/models/Lotto.js';
import Shop from '../src/models/Shop.js';
import WinningLotto from '../src/models/WinningLotto.js';
import WinningService from '../src/service/WinningService.js';

describe('WinningService 클래스 테스트', () => {
  const winningService = new WinningService();

  describe('당첨 통계 계산', () => {
    test('여러 로또의 당첨 결과를 집계한다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 4, 5, 6]), // 1등
        new Lotto([1, 2, 3, 4, 5, 7]), // 2등
        new Lotto([1, 2, 3, 4, 5, 8]), // 3등
        new Lotto([1, 2, 3, 4, 8, 9]), // 4등
        new Lotto([1, 2, 3, 8, 9, 10]), // 5등
        new Lotto([1, 2, 8, 9, 10, 11]), // 낙첨
      ];
      const shop = new Shop(6000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      const rankCounts = result.rankCounts;
      expect(rankCounts[RANK.FIRST]).toBe(1);
      expect(rankCounts[RANK.SECOND]).toBe(1);
      expect(rankCounts[RANK.THIRD]).toBe(1);
      expect(rankCounts[RANK.FOURTH]).toBe(1);
      expect(rankCounts[RANK.FIFTH]).toBe(1);
    });

    test('README 예시: 8,000원 구입, 5등 1개 당첨 시 수익률 62.5%', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([8, 21, 23, 41, 42, 43]),
        new Lotto([3, 5, 11, 16, 32, 38]),
        new Lotto([7, 11, 16, 35, 36, 44]),
        new Lotto([1, 8, 11, 31, 41, 42]),
        new Lotto([13, 14, 16, 38, 42, 45]),
        new Lotto([7, 11, 30, 40, 42, 43]),
        new Lotto([2, 13, 22, 32, 38, 45]),
        new Lotto([1, 3, 5, 14, 22, 45]), // 3개 일치 (5등)
      ];
      const shop = new Shop(8000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIFTH]).toBe(1);
      expect(result.totalPrize).toBe(5000);
      expect(result.yieldRate).toBe(62.5);
    });

    test('모두 낙첨 시 수익률 0.0%', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([8, 9, 10, 11, 12, 13]),
        new Lotto([14, 15, 16, 17, 18, 19]),
      ];
      const shop = new Shop(2000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.totalPrize).toBe(0);
      expect(result.yieldRate).toBe(0.0);
    });

    test('수익률은 소수점 둘째 자리에서 반올림한다. (올림)', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 8, 9, 10]), // 5등 5,000원
      ];
      const shop = new Shop(7000, tickets); // 5000 / 7000 * 100 = 71.428... -> 71.4%
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.yieldRate).toBe(71.4);
    });

    test('수익률은 소수점 둘째 자리에서 반올림한다. (버림)', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 8, 9, 10]), // 5등 5,000원
      ];
      const shop = new Shop(9000, tickets); // 5000 / 9000 * 100 = 55.555... -> 55.6%
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.yieldRate).toBe(55.6);
    });

    test('1등 당첨 시 총 당첨금이 20억원이다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [new Lotto([1, 2, 3, 4, 5, 6])];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIRST]).toBe(1);
      expect(result.totalPrize).toBe(2000000000);
    });

    test('2등 당첨 시 총 당첨금이 3천만원이다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [new Lotto([1, 2, 3, 4, 5, 7])];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.SECOND]).toBe(1);
      expect(result.totalPrize).toBe(30000000);
    });

    test('3등 당첨 시 총 당첨금이 150만원이다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [new Lotto([1, 2, 3, 4, 5, 8])];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.THIRD]).toBe(1);
      expect(result.totalPrize).toBe(1500000);
    });

    test('4등 당첨 시 총 당첨금이 5만원이다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [new Lotto([1, 2, 3, 4, 8, 9])];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FOURTH]).toBe(1);
      expect(result.totalPrize).toBe(50000);
    });

    test('5등 당첨 시 총 당첨금이 5천원이다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [new Lotto([1, 2, 3, 8, 9, 10])];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIFTH]).toBe(1);
      expect(result.totalPrize).toBe(5000);
    });

    test('복합 당첨: 1등 1개, 5등 2개', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 4, 5, 6]), // 1등
        new Lotto([1, 2, 3, 8, 9, 10]), // 5등
        new Lotto([1, 2, 3, 11, 12, 13]), // 5등
      ];
      const shop = new Shop(3000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIRST]).toBe(1);
      expect(result.rankCounts[RANK.FIFTH]).toBe(2);
      expect(result.totalPrize).toBe(2000010000); // 20억 + 1만원
    });

    test('보너스 번호는 5개 일치할 때만 영향을 준다. (4개 일치)', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 4, 7, 8]), // 4개 일치 + 보너스 = 4등
      ];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FOURTH]).toBe(1);
      expect(result.rankCounts[RANK.SECOND]).toBe(0);
    });

    test('보너스 번호는 5개 일치할 때만 영향을 준다. (3개 일치)', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 7, 8, 9]), // 3개 일치 + 보너스 = 5등
      ];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIFTH]).toBe(1);
      expect(result.rankCounts[RANK.SECOND]).toBe(0);
    });

    test('보너스 번호는 6개 일치할 때 영향을 주지 않는다.', async () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);
      const tickets = [
        new Lotto([1, 2, 3, 4, 5, 6]), // 6개 일치 (보너스는 의미없음) = 1등
      ];
      const shop = new Shop(1000, tickets);
      const result = await winningService.getResult(shop, winningLotto);

      expect(result.rankCounts[RANK.FIRST]).toBe(1);
      expect(result.rankCounts[RANK.SECOND]).toBe(0);
    });
  });
});
