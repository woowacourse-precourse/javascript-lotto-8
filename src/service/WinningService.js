import { LOTTO_NUMBER_COUNT, PRIZE_MONEY, RANK } from '../constants/lotto.js';
import Lotto from '../models/Lotto.js';
import LottoResult from '../models/LottoResult.js';
import Shop from '../models/Shop.js';
import WinningLotto from '../models/WinningLotto.js';

export default class WinningService {
  // 결과 반환
  /**
   *
   * @param {Shop} shop
   * @param {WinningLotto} winningLotto
   * @returns {LottoResult}
   */
  async getResult(shop, winningLotto) {
    // 각 등수별 당첨 개수 초기화
    /**
     * 5등 -> 3개 일치
     * 4등 -> 4개 일치
     * 3등 -> 5개 일치
     * 2등 -> 5개 + 보너스 일치
     * 1등 -> 6개 일치
     */
    const rankCounts = {
      [RANK.FIRST]: 0,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 0,
      [RANK.FOURTH]: 0,
      [RANK.FIFTH]: 0,
    };

    // 모든 로또 티켓을 순회하며 당첨 확인
    shop.tickets.forEach((lotto) => {
      const rank = this.#matchRankLotto(lotto, winningLotto);
      if (rank !== null) {
        rankCounts[rank]++;
      }
    });

    // 총 당첨 금액 계산
    const totalPrize = this.#calculateTotalPrize(rankCounts);

    const yieldRate = this.#calculateYield(totalPrize, shop.purchaseAmount);

    return new LottoResult(rankCounts, totalPrize, yieldRate);
  }

  // 특정 Lotto와 winningLotto 비교, 등수 확인
  /**
   *
   * @param {Lotto} lotto
   * @param {WinningLotto} winningLotto
   * @returns {number|null} 등수 (1~5) 또는 null (당첨되지 않음)
   */
  #matchRankLotto(lotto, winningLotto) {
    const lottoNumbers = lotto.numbers;
    const winningNumbers = winningLotto.winningLotto;
    const bonusNumber = winningLotto.bonusNumber;

    // 일치하는 번호 개수 계산
    const matchCount = lottoNumbers.filter((number) =>
      winningNumbers.includes(number),
    ).length;

    // 보너스 번호 일치 여부
    const hasBonusMatch = lottoNumbers.includes(bonusNumber);

    // 등수 결정
    if (matchCount === LOTTO_NUMBER_COUNT) {
      return RANK.FIRST; // 1등: 6개 일치
    }
    if (matchCount === LOTTO_NUMBER_COUNT - 1 && hasBonusMatch) {
      return RANK.SECOND; // 2등: 5개 + 보너스 일치
    }
    if (matchCount === LOTTO_NUMBER_COUNT - 1) {
      return RANK.THIRD; // 3등: 5개 일치
    }
    if (matchCount === LOTTO_NUMBER_COUNT - 2) {
      return RANK.FOURTH; // 4등: 4개 일치
    }
    if (matchCount === LOTTO_NUMBER_COUNT - 3) {
      return RANK.FIFTH; // 5등: 3개 일치
    }

    return null; // 당첨되지 않음
  }

  // 등수별 총 당첨금 계산
  /**
   *
   * @param {Object<number, number>} rankCounts RANK를 키로 하는 당첨 개수 객체
   * @returns {number} 총 당첨금
   */
  #calculateTotalPrize(rankCounts) {
    return Object.entries(rankCounts).reduce((total, [rank, count]) => {
      const rankNumber = Number(rank); // 문자열로 변환된 키를 숫자로 변환
      return total + count * PRIZE_MONEY[rankNumber];
    }, 0);
  }

  // 수익률 계산
  /**
   *
   * @param {number} totalPrize 총 당첨금
   * @param {number} purchaseAmount 구입 금액
   * @returns {number} 수익률 (소수점 둘째 자리에서 반올림)
   */
  #calculateYield(totalPrize, purchaseAmount) {
    const yieldRate = (totalPrize / purchaseAmount) * 100;
    // 소수점 둘째 자리에서 반올림
    return Math.round(yieldRate * 10) / 10;
  }
}
