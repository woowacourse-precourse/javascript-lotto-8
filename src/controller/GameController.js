import LottoDraw from '../entity/LottoDraw.js';
import LottoIssuer from '../entity/LottoIssuer.js';
import LottoResult from '../entity/LottoResult.js';
import BonusNumberValidator from '../utils/BonusNumberValidator.js';
import DrawNumberValidator from '../utils/DrawNumberValidator.js';
import PurChaseValidator from '../utils/PurchaseValidator.js';
import Input from './Input.js';
import Output from './Output.js';

class GameController {
  #input;
  #output;
  #issuer;
  #purchaseValidator;
  #drawNumberValidator;
  #bonusNumberValidator;

  constructor() {
    this.#input = new Input();
    this.#output = new Output();
    this.#issuer = new LottoIssuer();
    this.#purchaseValidator = new PurChaseValidator();
    this.#drawNumberValidator = new DrawNumberValidator();
    this.#bonusNumberValidator = new BonusNumberValidator();
  }

  async run() {
    const amount = await this.getPurchaseAmount();
    const lottos = this.issueLottos(amount);

    const drawNumbers = await this.getDrawNumbers();
    const bonusNumber = await this.getBonusNumber(drawNumbers);

    this.showResult(drawNumbers, bonusNumber, lottos, amount);
  }

  async getPurchaseAmount() {
    try {
      const input = await this.#input.readPurchaseAmount();
      this.#purchaseValidator.validate(input);
      return input;
    } catch (error) {
      this.#output.printError(error.message);
      return await this.getPurchaseAmount();
    }
  }

  issueLottos(amount) {
    const lottos = this.#issuer.issue(amount);
    this.#output.printCount(lottos.length);
    this.#output.printLottos(lottos);

    return lottos;
  }

  async getDrawNumbers() {
    try {
      const input = await this.#input.readDrawNumbers();
      this.#drawNumberValidator.validate(input);
      return input.map(Number);
    } catch (error) {
      this.#output.printError(error.message);
      return await this.getDrawNumbers();
    }
  }

  async getBonusNumber(drawNumbers) {
    try {
      const input = await this.#input.readBonusNumber();
      this.#bonusNumberValidator.validate(input, drawNumbers);
      return Number(input);
    } catch (error) {
      this.#output.printError(error.message);
      return await this.getBonusNumber(drawNumbers);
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
