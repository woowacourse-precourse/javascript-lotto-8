import LottoResult from '../models/LottoResult';

export default class WinningService {
  // 결과 반환
  getResult() {
    const rankCounts = this.#matchRankLotto();

    const totalPrize = this.#calculateTotalPrize();

    const yieldRate = this.#calculateYield();

    return LottoResult(rankCounts, totalPrize, yieldRate);
  }

  // 특정 Lotto, winningLotto 비교, 등수 확인
  #matchRankLotto(lotto, winningLotto) {}

  // 등수 별 총 당첨금 계산
  #calculateTotalPrize() {}

  // 수익률 계산
  #calculateYield() {}
}
