import Lotto from '../src/Lotto.js';
import LottoManager from '../src/LottoManager.js';

describe('LottoManager 클래스 테스트', () => {
  describe('buyLottos() 테스트', () => {
    test('로또 구입 금액 만큼 로또를 발행하고 각 로또가 Lotto 인스턴스여야 한다.', async () => {
      const lottoManager = new LottoManager();

      const amount = 3000;

      const lottos = await lottoManager.buyLottos(amount);

      expect(lottos).toHaveLength(3);

      lottos.forEach((lotto) => {
        expect(lotto).toBeInstanceOf(Lotto);
      });
    });
  });

  describe('calculateWinningStatistics() 테스트', () => {
    test('당첨 번호와 보너스 번호를 비교하여 등수별 수를 객체로 반환한다.', () => {
      const lottoManager = new LottoManager();

      lottoManager.lottos = [
        new Lotto([1, 2, 3, 4, 5, 6]),
        new Lotto([1, 2, 3, 4, 5, 7]),
        new Lotto([1, 2, 3, 4, 5, 10]),
        new Lotto([10, 11, 12, 13, 14, 15]),
        new Lotto([20, 21, 22, 23, 24, 25]),
      ];

      const winningNumbers = [1, 2, 3, 4, 5, 6];
      const bonusNumber = 10;

      const winningStatistics = lottoManager.calculateWinningStatistics(winningNumbers, bonusNumber);

      expect(winningStatistics[1]).toBe(1);
      expect(winningStatistics[2]).toBe(1);
      expect(winningStatistics[3]).toBe(1);
      expect(winningStatistics[4]).toBe(0);
      expect(winningStatistics[5]).toBe(0);
      expect(typeof winningStatistics).toBe('object'); // 객체인지
      expect(winningStatistics).not.toBeNull(); // null 제외
    });
  });

  describe('calculateProfitRate() 테스트', () => {
    test('수익률을 계산하여 소수점 둘째 자리에서 반올림한 퍼센트 문자열을 반환한다.', () => {
      const winningRecord = { 1: 0, 2: 1, 3: 0, 4: 0, 5: 0 };
      const totalPurchaseAmount = 5000;
      const lottoManager = new LottoManager();

      const profitRate = lottoManager.calculateProfitRate(winningRecord, totalPurchaseAmount);

      expect(profitRate).toBe('600000.00%');
    });

    test('당첨 내역이 모두 0개일 경우 수익률은 0.00%이다.', () => {
      const winningRecord = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      const totalPurchaseAmount = 5000;
      const lottoManager = new LottoManager();

      const profitRate = lottoManager.calculateProfitRate(winningRecord, totalPurchaseAmount);

      expect(profitRate).toBe('0.00%');
    });
  });
});
