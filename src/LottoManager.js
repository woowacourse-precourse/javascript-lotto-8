import Lotto from './Lotto.js';
import LottoMachine from './LottoMachine.js';

class LottoManager {
  constructor() {
    this.lottos = [];
  }
  // 로또 구매
  async buyLottos(amount) {
    // 구매 수량 만큼 로또 발행
    const count = amount / 1000;
    // 발행한 로또 lottos에 저장
    for (let i = 0; i < count; i++) {
      // 오름차순 정렬한 랜덤 번호 생성
      const numbers = LottoMachine.generateLottoNumbers();
      const lotto = new Lotto(numbers);
      this.lottos.push(lotto);
    }

    return this.lottos;
  }

  // 당첨 통계 내기
  calculateWinningStatistics() {}
}

export default LottoManager;
