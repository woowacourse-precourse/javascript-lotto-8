import LottoDraw from '../entity/LottoDraw.js';
import LottoIssuer from '../entity/LottoIssuer.js';
import LottoResult from '../entity/LottoResult.js';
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

    const drawNumbers = await this.getDrawNumbers();
    const bonusNumber = await this.getBonusNumber();

    this.showResult(drawNumbers, bonusNumber, lottos, amount);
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

  async getDrawNumbers() {
    try {
      const input = await this.#input.readDrawNumbers();
      //validator 예정
      return input;
    } catch (error) {
      this.#output.printError(error.message);
    }
  }

  async getBonusNumber() {
    try {
      const input = await this.#input.readBonusNumber();
      //validator
      return input;
    } catch (error) {
      this.#output.printError(error.message);
    }
  }

  showResult(drawNumbers, bonusNumber, lottos, amount) {
    const lottoDraw = new LottoDraw(drawNumbers, bonusNumber);
    const result = new LottoResult(lottos, lottoDraw);

    this.#output.printStatistics(result.getRank());
    this.#output.printProfitRate(result.calculateProfit(amount));
  }
}

export default GameController;
