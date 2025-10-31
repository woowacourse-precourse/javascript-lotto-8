import InputReader from "../io/InputReader.js";
import OutputWriter from "../io/OutputWriter.js";
import LottoCreator from "../LottoCreator.js";
import LottoCalculator from "../LottoCalculator.js";
import LottoRecord from "../model/LottoRecord.js";
import { Console } from "@woowacourse/mission-utils";

const LOTTO_PRICE = 1000;

class LottoProcessController {
  /**
   * Array<Lotto>
   */
  #lottos = new Array();
  #lottoCreator = new LottoCreator();
  #lottoRecord = new LottoRecord();
  #lottoCalculator = new LottoCalculator();
  #inputReader = new InputReader();
  #outputWriter = new OutputWriter();

  async run() {
    try {
      const purchaseAmount = await this.#inputReader.readPurchaseAmount();
      const lottoNumber = purchaseAmount / LOTTO_PRICE;

      Array.from({ length: lottoNumber }).forEach(() => {
        const lotto = this.#lottoCreator.createLotto();
        this.#lottos.push(lotto);
      });

      this.#outputWriter.printPurchasedLottoNumber(lottoNumber, this.#lottos);
      const winNumbers = await this.#inputReader.readWinNumbers();
      const winNumberArray = winNumbers.split(",").map((val) => Number(val));
      const bonusNumber = await this.#inputReader.readBonusNumber(winNumberArray);
      this.#lottoCalculator.calculateWin(this.#lottos, winNumberArray, bonusNumber, this.#lottoRecord);
      const profitRate = this.#lottoCalculator.calculateProfit(purchaseAmount, this.#lottoRecord);
      this.#outputWriter.printOutcome(this.#lottoRecord, profitRate);
    } catch (error) {
      throw error;
    }
  }
}

export default LottoProcessController;
