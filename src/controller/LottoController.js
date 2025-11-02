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
    const amount = await this.#inputView.readMoney();
    const money = Money.of(amount);

    this.#lottos = new LottoService({ money }).buy();

    this.#outputView.printLottos(formatLottosString(this.#lottos));
  }

  // 로또 개봉
  async scratchOff() {
    const { winningNumbers, bonusNumber } = await this.#readResultNumbers();
    const service = new RewardService(
      winningNumbers,
      bonusNumber,
      this.#lottos
    );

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

  async #readResultNumbers() {
    const winningNumbers = WinningNumbers.of(
      await this.#inputView.readWinningNumbers()
    );
    const bonusNumber = BonusNumber.of(
      await this.#inputView.readBonusNumber(),
      winningNumbers
    );

    return { winningNumbers, bonusNumber };
  }
}

export default LottoController;
