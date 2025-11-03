import LottoController from './LottoController.js';

class App {
  lottery;

  constructor(){
    this.lottery = new LottoController();
  }
  async run() {
    const lottery = this.lottery;
    try {
      await lottery.start();
    } catch (err) {
      await this.run();
    }
  }
}

export default App;
