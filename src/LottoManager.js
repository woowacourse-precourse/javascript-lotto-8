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
  calculateWinningStatistics(winningNumbers, bonusNumber) {
    // 당첨 내역 기록
    const match = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    // 당첨 순위 정보
    const rankInfo = [
      { rank: 1, count: 6, bonus: null },
      { rank: 2, count: 5, bonus: true },
      { rank: 3, count: 5, bonus: false },
      { rank: 4, count: 4, bonus: null },
      { rank: 5, count: 3, bonus: null },
    ];

    // 로또 번호 매칭 확인
    this.lottos.forEach((lotto) => {
      const matchCount = lotto.countMatchingNumbers(winningNumbers);
      const hasBonus = lotto.getNumbers().includes(bonusNumber);

      const rank = rankInfo.find(({ count, bonus }) => matchCount === count && (bonus === null || bonus === hasBonus));

      if (rank) {
        match[rank.rank] += 1;
      }
    });

    return match;
  }

  // 수익률 계산
  calculateProfitRate() {}
}

export default LottoManager;
