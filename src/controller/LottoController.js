import Money from '../model/Money.js';
import LottoService from '../service/LottoService.js';
import {
  formatLottosString,
  profitFormat,
  summaryFormat,
} from '../utils/string.js';
import BonusNumber from '../model/BonusNumber.js';
import WinningNumbers from '../model/WinningNumbers.js';
import RewardService from '../service/RewardService.js';
import { LOTTO } from '../constant/index.js';
import retry from '../utils/retry.js';

class LottoController {
  #inputView;

  #outputView;

  #lottos = [];

  constructor(view) {
    this.#inputView = view.input;
    this.#outputView = view.output;
  }

  async run() {
    await this.handleBuy();
    await this.scratchOff();
  }

  // 로또 구매
  async handleBuy() {
    const money = await this.#readValidMoney();
    this.#lottos = new LottoService({ money }).buy();

    this.#outputView.printLottos(formatLottosString(this.#lottos));
  }

  // 로또 개봉
  async scratchOff() {
    const winning = await this.#readValidWinningNumbers();
    const bonus = await this.#readValidBonusNumber(winning);
    const service = new RewardService(winning, bonus, this.#lottos);

    this.#showSummary(service);
    this.#showProfit(service);
  }

  #showSummary(service) {
    const summary = service.getSummary();
    this.#outputView.printSummary(summaryFormat(summary));
  }

  #showProfit(service) {
    const profit = service.getProfit(LOTTO.PRICE * this.#lottos.length);
    this.#outputView.printProfit(profitFormat(profit));
  }

  async #readValidMoney() {
    const money = await retry(
      async () => Money.of(await this.#inputView.readMoney()),
      (msg) => this.#outputView.printError(msg)
    );

    return money;
  }

  async #readValidWinningNumbers() {
    const winningNumbers = await retry(
      async () => WinningNumbers.of(await this.#inputView.readWinningNumbers()),
      (msg) => this.#outputView.printError(msg)
    );

    return winningNumbers;
  }

  async #readValidBonusNumber(winningNumbers) {
    const bonusNumber = await retry(
      async () =>
        BonusNumber.of(await this.#inputView.readBonusNumber(), winningNumbers),
      (msg) => this.#outputView.printError(msg)
    );

    return bonusNumber;
  }
}

export default LottoController;
