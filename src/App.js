import LottoController from './LottoController.js';

class App {
  async run() {
    const lottery = new LottoController();
    try {
      await lottery.start();
    } catch (err) {
      await lottery.start();
    }
  }
}

export default App;
