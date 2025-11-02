import GameController from './GameController';
class App {
  async run() {
    const controller = new GameController();
    await controller.play();
  }
}

export default App;
