import GameController from './GameController.js';
import OutputView from './OutputView.js';

class App {
  async run() {
    try {
    const controller = new GameController();
    await controller.play();      
    } catch(error) {
      OutputView.printError(error.message);
    }

  }
}

export default App;
