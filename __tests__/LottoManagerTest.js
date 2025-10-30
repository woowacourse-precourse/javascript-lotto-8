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
});
