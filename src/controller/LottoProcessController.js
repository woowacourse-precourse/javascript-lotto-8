import InputReader from "../io/InputReader.js";
import OutputWriter from "../io/OutputWriter.js";
import LottoCreator from "../LottoCreator.js";
import { Console } from "@woowacourse/mission-utils";

const LOTTO_PRICE = 1000;

class LottoProcessController {
  /**
   * Array<Lotto>
   */
  #lottos = new Array();
  #lottoCreator = new LottoCreator();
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
      const winNumberArray = winNumbers.split(",");
      const bonusNumber = await this.#inputReader.readBonusNumber(winNumberArray);
    } catch (error) {
      throw error;
    }
  }
}

export default LottoProcessController;
