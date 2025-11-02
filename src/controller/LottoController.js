import Money from '../model/Money.js';
import LottoService from '../service/LottoService.js';
import { formatLottosString } from '../utils/string.js';

class LottoController {
  #inputView;

  #outputView;

  constructor(view) {
    this.#inputView = view.input;
    this.#outputView = view.output;
  }

  async run() {
    await this.handleBuy();
  }

  async handleBuy() {
    const amount = await this.#inputView.readMoney();
    const money = Money.of(amount);
    const lottos = new LottoService({ money }).buy();

    this.#outputView.printLottos(formatLottosString(lottos));
  }
}

export default LottoController;
