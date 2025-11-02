import LottoIssuer from '../entity/LottoIssuer.js';
import Input from './Input.js';
import Output from './Output.js';

class GameController {
  #input;
  #output;
  #validator;

  constructor() {
    this.#input = new Input();
    this.#output = new Output();
    this.issuer = new LottoIssuer();
  }

  async run() {
    const amount = await this.getPurchaseAmount();
    const lottos = this.issueLottos(amount);
  }

  async getPurchaseAmount() {
    try {
      const input = await this.#input.readPurchaseAmount();
      return input;
    } catch (error) {
      this.#output.printError(error.message);
    }
  }

  issueLottos(amount) {
    const lottos = this.issuer.issue(amount);
    this.#output.printCount(lottos.length);
    this.#output.printLottos(lottos);

    return lottos;
  }
}

export default GameController;
