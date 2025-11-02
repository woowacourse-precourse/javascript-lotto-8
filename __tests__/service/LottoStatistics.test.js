import LottoStatistics from '../../src/service/LottoStatistics.js';
import Lotto from '../../src/domain/Lotto.js';
import WinningNumbers from '../../src/domain/WinningNumbers.js';

describe('LottoStatistics 서비스 클래스', () => {
  describe('calculateStatistics 메서드는', () => {
    test('여러 로또의 당첨 통계를 집계한다.', () => {
      // given
      const lottos = [
        new Lotto([1, 2, 3, 4, 5, 6]) /* 1등 */,
        new Lotto([1, 2, 3, 4, 5, 10]) /* 5개 일치 (보너스 없음 = 3등) */,
        new Lotto([1, 2, 3, 4, 10, 11]) /* 4개 일치 (4등) */,
        new Lotto([1, 2, 3, 10, 11, 12]) /* 3개 일치 (5등) */,
        new Lotto([10, 11, 12, 13, 14, 15]) /* 낙첨 */,
      ];
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const statistics = LottoStatistics.calculateStatistics(lottos, winning);

      // then
      expect(statistics).toEqual({
        rank3: 1,
        rank4: 1,
        rank5: 1,
        rank5Bonus: 0,
        rank6: 1,
      });
    });

    test('보너스 번호가 일치하는 경우를 올바르게 집계한다.', () => {
      // given
      const lottos = [
        new Lotto([1, 2, 3, 4, 5, 10]) /* 5개 일치 + 보너스(10) = 2등 */,
        new Lotto([1, 2, 3, 4, 5, 11]) /* 5개 일치 (보너스 없음) = 3등 */,
      ];
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 10);

      // when
      const statistics = LottoStatistics.calculateStatistics(lottos, winning);

      // then
      expect(statistics).toEqual({
        rank3: 0,
        rank4: 0,
        rank5: 1,
        rank5Bonus: 1,
        rank6: 0,
      });
    });

    test('낙첨 로또는 통계에 포함되지 않는다.', () => {
      // given
      const lottos = [
        new Lotto([10, 11, 12, 13, 14, 15]),
        new Lotto([20, 21, 22, 23, 24, 25]),
      ];
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const statistics = LottoStatistics.calculateStatistics(lottos, winning);

      // then
      expect(statistics).toEqual({
        rank3: 0,
        rank4: 0,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      });
    });

    test('빈 배열에 대해 빈 통계를 반환한다.', () => {
      // given
      const lottos = [];
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const statistics = LottoStatistics.calculateStatistics(lottos, winning);

      // then
      expect(statistics).toEqual({
        rank3: 0,
        rank4: 0,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      });
    });
  });

  describe('calculateProfitRate 메서드는', () => {
    test('수익률을 소수점 둘째 자리에서 반올림하여 반환한다.', () => {
      // given
      const purchaseAmount = 8000;
      const statistics = {
        rank3: 1,
        rank4: 0,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      };

      // when
      const profitRate = LottoStatistics.calculateProfitRate(
        purchaseAmount,
        statistics
      );

      // then
      expect(profitRate).toBe('62.5');
    });

    test('수익률을 올바르게 계산한다.', () => {
      // given
      const purchaseAmount = 5000;
      const statistics = {
        rank3: 0,
        rank4: 1,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      };

      // when
      const profitRate = LottoStatistics.calculateProfitRate(
        purchaseAmount,
        statistics
      );

      // then
      expect(profitRate).toBe('1000.0');
    });

    test('낙첨인 경우 0%를 반환한다.', () => {
      // given
      const purchaseAmount = 3000;
      const statistics = {
        rank3: 0,
        rank4: 0,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      };

      // when
      const profitRate = LottoStatistics.calculateProfitRate(
        purchaseAmount,
        statistics
      );

      // then
      expect(profitRate).toBe('0.0');
    });

    test('모든 등급의 당첨금을 합산하여 계산한다.', () => {
      // given
      const purchaseAmount = 14_000_000;
      const statistics = {
        rank3: 1 /* 5,000 */,
        rank4: 1 /* 50,000 */,
        rank5: 1 /* 1,500,000 */,
        rank5Bonus: 1 /* 30,000,000 */,
        rank6: 1 /* 2,000,000,000 */,
      };

      // when
      const profitRate = LottoStatistics.calculateProfitRate(
        purchaseAmount,
        statistics
      );

      // then
      // 수익률: 2,031,555,000 / 14,000,000 * 100 = 14,511.11%
      expect(profitRate).toBe('14511.1');
    });
  });
});
