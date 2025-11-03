import LottoController from './LottoController.js';

class App {
  async run() {
    try {
      const lottery = new LottoController();
      await lottery.start();
    } catch (err) {
      const app = new App();
      await app.run();
    }
  }
}

export default App;
