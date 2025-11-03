import Lotto from '../Lotto.js';
import BonusNumberValidator from '../models/BonusNumberValidator.js';
import LottoEngine from '../models/LottoEngine.js';
import PurchaseAmountValidator from '../models/PurchaseAmountValidator.js';
import InputParser from '../utils/InputParser.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';

class LottoController {
  static async start() {
    const purchaseAmount = await this.#handlePurchasePhase();
    const { winningLotto, bonusNumber } = await this.#handleWinningPhase();

    const resultStats = LottoEngine.calculateResult(
      this.lottos,
      winningLotto,
      bonusNumber
    );

    this.#handleResultPhase(resultStats, purchaseAmount);
  }

  /**
   * [공통 로직] 비동기 함수(validationFn)를 실행하고,
   * 오류 발생 시 OutputView를 통해 출력 후 재시도하는 루프를 관리합니다.
   * 무한 루프를 사용하므로 반드시 validationFn 내부에서
   * 정상 종료 시 return 되어야 합니다.
   * @param {function} validationFn - 입력 및 유효성 검증을 수행하고 Promise를 반환하는 함수
   * @returns {Promise<any>} 유효성 검증을 통과한 값
   */
  static async #retryOnFailure(validationFn) {
    // 이름 변경: #retryOnValidationError -> #retryOnFailure
    while (true) {
      try {
        // 전달받은 비동기 함수를 실행
        return await validationFn.call(this);
      } catch (error) {
        // 오류 메시지 출력 후 재시도
        OutputView.print(error.message);
      }
    }
  }

  static async validateAndGetPurchaseAmount() {
    const input = await InputView.readPurchaseAmount();
    const amount = InputParser.parseNumber(input);
    PurchaseAmountValidator.assertValid(amount);
    return amount;
  }

  static async readPurchaseAmountUntilValid() {
    return await this.#retryOnFailure(this.validateAndGetPurchaseAmount);
  }

  static async validateAndGetWinningLottoNumbers() {
    const input = await InputView.readWinningNumbers();
    const numbers = InputParser.parseNumbers(input);
    return new Lotto(numbers);
  }

  static async readWinningLottoNumbersUntilValid() {
    return await this.#retryOnFailure(this.validateAndGetWinningLottoNumbers);
  }

  static async validateAndGetBonusNumber(winningLotto) {
    const input = await InputView.readBonusNumber();
    const number = InputParser.parseNumber(input);
    BonusNumberValidator.assertValid(winningLotto, number);
    return number;
  }

  static async readBonusNumberUntilValid(winningLotto) {
    const validationFn = () => this.validateAndGetBonusNumber(winningLotto);
    return await this.#retryOnFailure(validationFn);
  }

  static async #handlePurchasePhase() {
    const purchaseAmount = await this.readPurchaseAmountUntilValid();
    OutputView.printPurchaseCount(purchaseAmount);

    this.lottos = LottoEngine.generateLottos(purchaseAmount);
    OutputView.printLottos(this.lottos);

    return purchaseAmount;
  }

  static async #handleWinningPhase() {
    const winningLotto = await this.readWinningLottoNumbersUntilValid();
    const bonusNumber = await this.readBonusNumberUntilValid(winningLotto);
    return { winningLotto, bonusNumber };
  }

  static #handleResultPhase(resultStats, purchaseAmount) {
    OutputView.printResult(resultStats);

    const profitRate = LottoEngine.calculateProfitRate(
      resultStats,
      purchaseAmount
    );
    OutputView.printProfitRate(profitRate);
  }
}

export default LottoController;
