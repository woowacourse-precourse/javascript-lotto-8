import LottoController from "./LottoController.js";

class App {
  async run() {
    const lottoController = new LottoController();
    await lottoController.run();
    lottoController.processResult();
  }
}

export default App;
