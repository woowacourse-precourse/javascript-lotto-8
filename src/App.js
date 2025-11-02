import WinningNumbers from './domains/WinningNumbers.js';
import issueLottos from './models/issueLottos.js';
import simulateLotto from './models/simulateLotto.js';
import readString from './utils/input.js';
import { printIssuedLottos, printWinningDetails, printErrorMessage } from './utils/output.js';
import {
  validatePurchaseAmountInput,
  validateWinningNumbersInput,
  validateBonusNumberInput,
} from './utils/validators.js';
import { parseCommaSeparatedNumbers, parseNumber } from './utils/parsers.js';
import PROMPT_MESSAGES from './constants/promptMessages.js';

class App {
  async #readPurchaseAmount() {
    const input = await readString(PROMPT_MESSAGES.PURCHASE_AMOUNT_INPUT);
    validatePurchaseAmountInput(input);
    return parseNumber(input);
  }

  async #readWinningNumbers() {
    const input = await readString(PROMPT_MESSAGES.WINNING_NUMBERS_INPUT);
    validateWinningNumbersInput(input);
    return parseCommaSeparatedNumbers(input);
  }

  async #readBonusNumber() {
    const input = await readString(PROMPT_MESSAGES.BONUS_NUMBER_INPUT);
    validateBonusNumberInput(input);
    return parseNumber(input);
  }

  async #purchaseLottos() {
    const purchaseAmount = await this.#readPurchaseAmount();
    const lottos = issueLottos(purchaseAmount);
    printIssuedLottos(lottos);
    return { purchaseAmount, lottos };
  }

  async #getWinningNumbers() {
    const winningNumbersArray = await this.#readWinningNumbers();
    const bonusNumber = await this.#readBonusNumber();
    return new WinningNumbers(winningNumbersArray, bonusNumber);
  }

  #calculateAndPrintResults(winningNumbers, lottos, purchaseAmount) {
    const { winningCounts, earningRate } = simulateLotto(winningNumbers, lottos, purchaseAmount);
    printWinningDetails(winningCounts, earningRate);
  }

  async run() {
    try {
      const { purchaseAmount, lottos } = await this.#purchaseLottos();
      const winningNumbers = await this.#getWinningNumbers();
      this.#calculateAndPrintResults(winningNumbers, lottos, purchaseAmount);
    } catch (error) {
      printErrorMessage(error.message);
    }
  }
}

export default App;
