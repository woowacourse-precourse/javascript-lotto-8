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
import PROMPT_MESSAGES from './constants/promptMessages.js';

class App {
  async #readPurchaseAmount() {
    const input = await readString(PROMPT_MESSAGES.PURCHASE_AMOUNT_INPUT);
    validatePurchaseAmountInput(input);
    return Number(input);
  }

  async #readWinningNumbers() {
    const input = await readString(PROMPT_MESSAGES.WINNING_NUMBERS_INPUT);
    validateWinningNumbersInput(input);
    return input;
  }

  async #readBonusNumber() {
    const input = await readString(PROMPT_MESSAGES.BONUS_NUMBER_INPUT);
    validateBonusNumberInput(input);
    return input;
  }

  #parseWinningNumbers(winningNumbers) {
    return winningNumbers.split(',').map((number) => Number(number.trim()));
  }

  async run() {
    try {
      const purchaseAmount = await this.#readPurchaseAmount();
      const lottos = issueLottos(purchaseAmount);
      printIssuedLottos(lottos);

      const winningNumbersArray = this.#parseWinningNumbers(await this.#readWinningNumbers());
      const bonusNumber = await this.#readBonusNumber();
      const winningNumbers = new WinningNumbers(winningNumbersArray, Number(bonusNumber));

      const { winningCounts, earningRate } = simulateLotto(winningNumbers, lottos, purchaseAmount);

      printWinningDetails(winningCounts, earningRate);
    } catch (error) {
      printErrorMessage(error.message);
    }
  }
}

export default App;
