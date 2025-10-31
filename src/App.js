import LottoProcessController from "./controller/LottoProcessController.js";

class App {
  async run() {
    const lottoProcessController = new LottoProcessController();
    lottoProcessController.run();
  }
}

export default App;
