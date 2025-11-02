import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import OutputView from './OutputView.js';
import Validation from './Validation.js';
import LottoGame from './LottoGame.js';

class App {
  #lottoGame;

  constructor() {
    this.#lottoGame = new LottoGame();
  }

  async run() {
    try {
      // 로또 구입
      const purchaseAmount = await this.#getValidPurchaseAmount();
      this.#lottoGame.buyLottos(purchaseAmount);

      // 로또 발행
      const lottos = this.#lottoGame.getLottos();
      OutputView.printIssuedLottos(lottos);

      // 당첨 번호 입력
      const winningNumbers = await this.#getValidWinningNumbers();
      this.#lottoGame.setWinningLotto(winningNumbers);
      // 보너스 번호 입력
      const bonusNumber = await this.#getValidBonusNumber(winningNumbers);
      this.#lottoGame.setBonusNumber(bonusNumber);

      // 통계 및 수익률 계산
      const statistics = this.#lottoGame.calculateStatistics();
      const profitRate = this.#lottoGame.calculateProfitRate(statistics, purchaseAmount);

      OutputView.printStatisticsHeader();
      OutputView.printStatistics(statistics);
      OutputView.printProfitRate(profitRate);
    } catch (err) {
      Console.print(err.message);
    }
  }

  /**
   * 유효한 구입 금액을 입력받을 때까지 반복
   * @returns {Promise<number>} 유효성 검사를 통과한 구입 금액
   */
  async #getValidPurchaseAmount() {
    while (true) {
      try {
        const amountInput = await InputView.readPurchaseAmount();
        const validAmount = Validation.validatePurchaseAmount(amountInput);
        return validAmount;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  /**
   * 유효한 당첨 번호를 입력받을 때까지 반복합니다.
   * @returns {Promise<number[]>} 유효성 검사를 통과한 당첨 번호 배열
   */
  async #getValidWinningNumbers() {
    while (true) {
      try {
        const numbersInput = await InputView.readWinningNumbers();
        const validNumbers = Validation.validateWinningNumbers(numbersInput);
        return validNumbers;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  /**
   * 유효한 보너스 번호를 입력받을 때까지 반복합니다.
   * @param {number[]} winningNumbers - 중복 검사를 위한 당첨 번호 배열
   * @returns {Promise<number>} 유효성 검사를 통과한 보너스 번호
   */
  async #getValidBonusNumber(winningNumbers) {
    while (true) {
      try {
        const numberInput = await InputView.readBonusNumber();
        const validNumber = Validation.validateBonusNumber(numberInput, winningNumbers);
        return validNumber;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }
}

export default App;
