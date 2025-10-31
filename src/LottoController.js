import InputView from "./InputView.js";

class LottoController {
    constructor() {
        this.purchasePrice = 0;
    }

    run = async () => {
        const purchasePrice = await InputView.inputPurchasePrice();
    }
}

export default LottoController;