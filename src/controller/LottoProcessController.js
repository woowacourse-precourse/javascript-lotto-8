import { Console, MissionUtils } from "@woowacourse/mission-utils";
import InputReader from "../io/InputReader.js";
import OutputWriter from "../io/OutputWriter.js";
import Lotto from "../Lotto.js";

const LOTTO_PRICE = 1000;

class LottoProcessController {
  #lottos = new Array();
  #inputReader = new InputReader();
  #outputWriter = new OutputWriter();

  async run() {
    const purchaseAmount = await this.#inputReader.readPurchaseAmount();
    const lottoNumber = purchaseAmount / LOTTO_PRICE;

    Array.from({ length: lottoNumber }).forEach(() => {
      const randomNumbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(randomNumbers);
      this.#lottos.push(lotto.getLottoNumbers());
    });

    this.#outputWriter.printPurchasedLottoNumber(lottoNumber, this.#lottos);
  }
}

export default LottoProcessController;
