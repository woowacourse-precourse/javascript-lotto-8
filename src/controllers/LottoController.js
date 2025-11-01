import { OutputView } from "../views";

class LottoController {
  async run() {
    try {
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}
export default LottoController;
