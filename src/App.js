import WinningNumbers from './domains/WinningNumbers.js';
import issueLottos from './models/issueLottos.js';
import simulateLotto from './models/simulateLotto.js';
import readString from './utils/input.js';
import { printIssuedLottos, printWinningDetails, printErrorMessage } from './utils/output.js';
import {
  validatePurchaseAmountInput,
  validateWinningNumbersInput,
  validateBonusNumberInput,
  validateLottoNumbers,
} from './utils/validators.js';
import { parseCommaSeparatedNumbers, parseNumber } from './utils/parsers.js';
import PROMPT_MESSAGES from './constants/promptMessages.js';

class App {
  async #readPurchaseAmount() {
    while (true) {
      try {
        const input = await readString(PROMPT_MESSAGES.PURCHASE_AMOUNT_INPUT);
        validatePurchaseAmountInput(input);
        return parseNumber(input);
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  async #readWinningNumbers() {
    while (true) {
      try {
        const input = await readString(PROMPT_MESSAGES.WINNING_NUMBERS_INPUT);
        validateWinningNumbersInput(input);
        return parseCommaSeparatedNumbers(input);
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  async #readBonusNumber() {
    while (true) {
      try {
        const input = await readString(PROMPT_MESSAGES.BONUS_NUMBER_INPUT);
        validateBonusNumberInput(input);
        return parseNumber(input);
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  async #purchaseLottos() {
    while (true) {
      try {
        const purchaseAmount = await this.#readPurchaseAmount();
        const lottos = issueLottos(purchaseAmount);
        printIssuedLottos(lottos);
        return { purchaseAmount, lottos };
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  async #getWinningNumbers() {
    while (true) {
      try {
        const winningNumbersArray = await this.#readWinningNumbers();
        validateLottoNumbers(winningNumbersArray);
        const bonusNumber = await this.#readBonusNumber();
        return new WinningNumbers(winningNumbersArray, bonusNumber);
      } catch (error) {
        printErrorMessage(error.message);
      }
    }
  }

  #calculateAndPrintResults(winningNumbers, lottos, purchaseAmount) {
    const { winningCounts, earningRate } = simulateLotto(winningNumbers, lottos, purchaseAmount);
    printWinningDetails(winningCounts, earningRate);
  }

  async run() {
    const { purchaseAmount, lottos } = await this.#purchaseLottos();
    const winningNumbers = await this.#getWinningNumbers();
    this.#calculateAndPrintResults(winningNumbers, lottos, purchaseAmount);
  }
}

export default App;
