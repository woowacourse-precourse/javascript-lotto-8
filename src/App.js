import LottoProcessController from "./controller/LottoProcessController.js";

class App {
  async run() {
    const lottoProcessController = new LottoProcessController();
    return lottoProcessController.run();
  }
}

export default App;
