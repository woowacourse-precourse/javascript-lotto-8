import WinningNumbers from '../domain/WinningNumbers.js';
import issueLottos from '../models/issueLottos.js';
import LottoSimulator from '../models/LottoSimulator.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import PROMPT_MESSAGES from '../constants/promptMessages.js';

class LottoController {
  #inputView;
  #outputView;

  constructor() {
    this.#inputView = new InputView();
    this.#outputView = new OutputView();
  }

  async #readPurchaseAmount() {
    return this.#inputView.readString(PROMPT_MESSAGES.PURCHASE_AMOUNT_INPUT);
  }

  async #readWinningNumbers() {
    return this.#inputView.readString(PROMPT_MESSAGES.WINNING_NUMBERS_INPUT);
  }

  async #readBonusNumber() {
    return this.#inputView.readString(PROMPT_MESSAGES.BONUS_NUMBER_INPUT);
  }

  #parseWinningNumbers(winningNumbers) {
    return winningNumbers.split(',').map((number) => Number(number.trim()));
  }

  async start() {
    const purchaseAmount = await this.#readPurchaseAmount();
    const lottos = issueLottos(purchaseAmount);
    this.#outputView.printIssuedLottos(lottos);

    const winningNumbersArray = this.#parseWinningNumbers(await this.#readWinningNumbers());
    const bonusNumber = await this.#readBonusNumber();
    const winningNumbers = new WinningNumbers(winningNumbersArray, Number(bonusNumber));

    const simulator = new LottoSimulator();
    const { winningCounts, earningRate } = simulator.simulate(
      winningNumbers,
      lottos,
      Number(purchaseAmount)
    );

    this.#outputView.printWinningDetails(winningCounts, earningRate);
  }
}

export default LottoController;
