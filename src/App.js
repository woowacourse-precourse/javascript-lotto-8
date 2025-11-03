import { GameController } from "./controller/GameController.js";

class App {
  #gameController;

  constructor() {
    this.#gameController = new GameController();
  }

  async run() {
    await this.#gameController.run();
  }
}

export default App;
