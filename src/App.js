import GameController from './controller/GameController.js';

class App {
  async run() {
    await GameController.run();
  }
}

export default App;
