import Lotto from './Lotto.js';
import BonusNumber from './domains/BonusNumber.js';
import issueLottos from './models/issueLottos.js';
import simulateLotto from './models/simulateLotto.js';
import readString from './utils/input.js';
import { printIssuedLottos, printWinningDetails, printErrorMessage } from './utils/output.js';
import {
  validatePurchaseAmountInput,
  validateWinningLottoNumbersInput,
  validateBonusNumberInput,
} from './utils/validators.js';
import { parseCommaSeparatedNumbers, parseNumber } from './utils/parsers.js';
import PROMPT_MESSAGES from './constants/promptMessages.js';

class App {
  async #retryOnError(callback) {
    while (true) {
      try {
        return await callback();
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  async #readPurchaseAmount() {
    return this.#retryOnError(async () => {
      const input = await readString(PROMPT_MESSAGES.PURCHASE_AMOUNT_INPUT);
      validatePurchaseAmountInput(input);
      return parseNumber(input);
    });
  }

  async #readWinningLottoNumbers() {
    return this.#retryOnError(async () => {
      const input = await readString(PROMPT_MESSAGES.WINNING_LOTTO_NUMBERS_INPUT);
      validateWinningLottoNumbersInput(input);
      return parseCommaSeparatedNumbers(input);
    });
  }

  async #readBonusNumber() {
    return this.#retryOnError(async () => {
      const input = await readString(PROMPT_MESSAGES.BONUS_NUMBER_INPUT);
      validateBonusNumberInput(input);
      return parseNumber(input);
    });
  }

  async #purchaseLottos() {
    return this.#retryOnError(async () => {
      const purchaseAmount = await this.#readPurchaseAmount();
      const lottos = issueLottos(purchaseAmount);
      printIssuedLottos(lottos);
      return { purchaseAmount, lottos };
    });
  }

  async #getWinningLotto() {
    return this.#retryOnError(async () => {
      const numbers = await this.#readWinningLottoNumbers();
      return new Lotto(numbers);
    });
  }

  async #getBonusNumber(winningNumbers) {
    return this.#retryOnError(async () => {
      const value = await this.#readBonusNumber(winningNumbers);
      return new BonusNumber(value, winningNumbers);
    });
  }

  async #getWinningNumbers() {
    const winningLotto = await this.#getWinningLotto();
    const bonusNumber = await this.#getBonusNumber(winningLotto.getNumbers());
    return { winningLotto, bonusNumber };
  }

  #calculateAndPrintResults(winningLotto, bonusNumber, lottos, purchaseAmount) {
    const { winningCounts, earningRate } = simulateLotto(
      winningLotto,
      bonusNumber,
      lottos,
      purchaseAmount
    );
    printWinningDetails(winningCounts, earningRate);
  }

  async run() {
    const { purchaseAmount, lottos } = await this.#purchaseLottos();
    const { winningLotto, bonusNumber } = await this.#getWinningNumbers();
    this.#calculateAndPrintResults(winningLotto, bonusNumber, lottos, purchaseAmount);
  }
}

export default App;
