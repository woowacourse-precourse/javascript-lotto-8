import InputView from "./view/InputView.js";
import OutputView from "./view/OutputView.js";
import LottoService from "./service/LottoService.js";
import LottoController from "./controller/LottoController.js";

class App {
  async run() {
    const controller = new LottoController({
      inputView: InputView,
      outputView: OutputView,
      lottoService: new LottoService(),
    });
    await controller.start();
  }
}

export default App;
