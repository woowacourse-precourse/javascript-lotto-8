import Lotto from "./Lotto.js";

class App {
  async run() {
    const INPUT_HANDLER = new InputHandler();
    const LOTTO_GENERATOR = new LottoGenerator();
    const PURCHASE_AMOUNT = INPUT_HANDLER.insertPurchaseAmount();
    const LOTTO_NUMBERS = INPUT_HANDLER.insertLottoNumbers();
    const NUMBERS = LOTTO_GENERATOR.generateLotto(PURCHASE_AMOUNT);
    const LOTTO = new Lotto(NUMBERS);
  }
}

export default App;
