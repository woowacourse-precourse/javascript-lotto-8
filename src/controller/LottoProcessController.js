import InputReader from "../io/InputReader.js";
import Validator from "../validator/Validator.js";

class LottoProcessController {
  async run() {
    const inputReader = new InputReader();
    inputReader.readPurchaseAmount();
  }
}

export default LottoProcessController;
