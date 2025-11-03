import LottoDraw from '../entity/LottoDraw.js';
import LottoIssuer from '../entity/LottoIssuer.js';
import LottoResult from '../entity/LottoResult.js';
import BonusNumberValidator from '../utils/BonusNumberValidator.js';
import DrawNumberValidator from '../utils/DrawNumberValidator.js';
import PurchaseValidator from '../utils/PurchaseValidator.js';
import Input from './Input.js';
import Output from './Output.js';

class GameController {
  static async run() {
    const amount = await this.getPurchaseAmount();
    const lottos = this.issueLottos(amount);

    const drawNumbers = await this.getDrawNumbers();
    const bonusNumber = await this.getBonusNumber(drawNumbers);

    this.showResult(drawNumbers, bonusNumber, lottos, amount);
  }

  static async getPurchaseAmount() {
    try {
      const input = await Input.readPurchaseAmount();
      PurchaseValidator.validate(input);
      return input;
    } catch (error) {
      Output.printError(error.message);
      return await this.getPurchaseAmount();
    }
  }

  static issueLottos(amount) {
    const lottos = LottoIssuer.issue(amount);
    Output.printCount(lottos.length);
    Output.printLottos(lottos);

    return lottos;
  }

  static async getDrawNumbers() {
    try {
      const input = await Input.readDrawNumbers();
      DrawNumberValidator.validate(input);
      return input.map(Number);
    } catch (error) {
      Output.printError(error.message);
      return await this.getDrawNumbers();
    }
  }

  static async getBonusNumber(drawNumbers) {
    try {
      const input = await Input.readBonusNumber();
      BonusNumberValidator.validate(input, drawNumbers);
      return Number(input);
    } catch (error) {
      Output.printError(error.message);
      return await this.getBonusNumber(drawNumbers);
    }
  }

  static showResult(drawNumbers, bonusNumber, lottos, amount) {
    const lottoDraw = new LottoDraw(drawNumbers, bonusNumber);
    const result = new LottoResult(lottos, lottoDraw);

    Output.printStatistics(result.getRank());
    Output.printProfitRate(result.calculateProfit(amount));
  }
}

export default GameController;
