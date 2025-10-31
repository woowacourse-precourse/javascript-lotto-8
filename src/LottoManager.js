import Lotto from './Lotto.js';
import LottoMachine from './LottoMachine.js';

class LottoManager {
  #rankInfo = [
    { rank: 1, count: 6, bonus: null, prize: 2000000000 },
    { rank: 2, count: 5, bonus: true, prize: 30000000 },
    { rank: 3, count: 5, bonus: false, prize: 1500000 },
    { rank: 4, count: 4, bonus: null, prize: 50000 },
    { rank: 5, count: 3, bonus: null, prize: 5000 },
  ];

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

  calculateWinningStatistics(winningNumbers, bonusNumber) {
    const winningRecord = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    this.lottos.forEach((lotto) => {
      const rank = this.#getRank(lotto, winningNumbers, bonusNumber);
      if (rank) {
        winningRecord[rank.rank] += 1;
      }
    });

    return winningRecord;
  }

  #getRank(lotto, winningNumbers, bonusNumber) {
    const matchCount = lotto.countMatchingNumbers(winningNumbers);
    const hasBonus = lotto.getNumbers().includes(bonusNumber);

    return this.#rankInfo.find(({ count, bonus }) => matchCount === count && (bonus === null || bonus === hasBonus));
  }

  #calculateTotalPrize(winningRecords) {
    return this.#rankInfo.reduce((total, { rank, prize }) => total + (winningRecords[rank] || 0) * prize, 0);
  }

  // 수익률 계산
  calculateProfitRate(winningRecords, totalPurchaseAmount) {
    const totalPrize = this.#calculateTotalPrize(winningRecords);
    const rate = (totalPrize / totalPurchaseAmount) * 100;
    return `${rate.toFixed(2)}%`;
  }
}

export default LottoManager;
