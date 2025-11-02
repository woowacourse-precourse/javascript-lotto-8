import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';
import InputValidator from './view/validator/InputValidator.js';
import LottoMachine from './service/LottoMachine.js';
import LottoStatistics from './service/LottoStatistics.js';
import WinningNumbers from './domain/WinningNumbers.js';

class App {
  async run() {
    const purchaseAmount = await this.#getPurchaseAmount();
    const lottos = this.#publishLottos(purchaseAmount);
    OutputView.printPurchasedLottos(lottos.length, lottos);

    const winningNumbers = await this.#getWinningNumbers();
    const statistics = LottoStatistics.calculateStatistics(
      lottos,
      winningNumbers
    );
    const profitRate = LottoStatistics.calculateProfitRate(
      purchaseAmount,
      statistics
    );

    OutputView.printStatistics(statistics);
    OutputView.printProfitRate(profitRate);
  }

  /**
   * 구입 금액을 입력받고 검증합니다.
   * @private
   * @returns {Promise<number>} 검증된 구입 금액
   */
  async #getPurchaseAmount() {
    while (true) {
      try {
        const input = await InputView.readPurchaseAmount();
        InputValidator.validatePurchaseAmount(input);
        return Number(input);
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  /**
   * 로또를 발행합니다.
   * @private
   * @param {number} purchaseAmount - 구입 금액
   * @returns {Lotto[]} 발행된 로또 배열
   */
  #publishLottos(purchaseAmount) {
    const count = purchaseAmount / LottoStatistics.LOTTO_PRICE;
    return LottoMachine.publish(count);
  }

  /**
   * 당첨 번호와 보너스 번호를 입력받고 검증합니다.
   * @private
   * @returns {Promise<WinningNumbers>} 검증된 WinningNumbers 인스턴스
   */
  async #getWinningNumbers() {
    const winningNumbersArray = await this.#getWinningNumbersArray();

    while (true) {
      try {
        const bonusNumber = await this.#getBonusNumber();
        return new WinningNumbers(winningNumbersArray, bonusNumber);
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  /**
   * 당첨 번호 배열을 입력받고 검증합니다.
   * @private
   * @returns {Promise<number[]>} 검증된 당첨 번호 배열
   */
  async #getWinningNumbersArray() {
    while (true) {
      try {
        const inputArray = await InputView.readWinningNumbers();
        InputValidator.validateWinningNumbersFormat(inputArray);
        return inputArray.map((num) => Number(num));
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  /**
   * 보너스 번호를 입력받고 형식을 검증합니다.
   * 범위 및 중복 검증은 WinningNumbers 생성자에서 수행됩니다.
   * @private
   * @returns {Promise<number>} 검증된 보너스 번호 (형식만)
   */
  async #getBonusNumber() {
    const input = await InputView.readBonusNumber();
    InputValidator.validateBonusNumberFormat(input);
    return Number(input);
  }
}

export default App;
