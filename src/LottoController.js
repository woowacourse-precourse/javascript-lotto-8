import { LOTTO_PRICE } from "./data.js";
import InputView from "./InputView.js";

class LottoController {
    constructor() {
        this.purchasePrice = 0;
        this.lottoCount = 0;
    }

    #calculateLottoCount = (purchasePrice) => {
        return purchasePrice / LOTTO_PRICE;
    }

    run = async () => {
        const purchasePrice = await InputView.inputPurchasePrice();
        this.lottoCount = this.#calculateLottoCount(purchasePrice);
    }
}

export default LottoController;