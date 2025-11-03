import LottoController from './controllers/LottoController.js';

class App {
  async run() {
    try {
      await LottoController.start();
    } catch (error) {
      console.error('[FATAL]', error.message);
    }
  }
}

export default App;
