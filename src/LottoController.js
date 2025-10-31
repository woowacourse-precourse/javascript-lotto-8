import { LOTTO_PRICE } from "./data.js";
import InputView from "./InputView.js";
import LottoMachine from "./LottoMachine.js";
import PrintView from "./PrintView.js";

class LottoController {
    #purchasePrice;
    #lottoCount;
    #lottos;

    constructor() {
        this.#purchasePrice = 0;
        this.#lottoCount = 0;
        this.#lottos = [];
    }

    #calculateLottoCount = (purchasePrice) => {
        return purchasePrice / LOTTO_PRICE;
    }

    run = async () => {
        const purchasePrice = await InputView.inputPurchasePrice();
        this.#lottoCount = this.#calculateLottoCount(purchasePrice);
        this.#lottos = LottoMachine.generateMultipleLotto(this.#lottoCount);

        PrintView.printLottoCount(this.#lottoCount);
        PrintView.printMultipleLottos(this.#lottos);
    }
}

export default LottoController;