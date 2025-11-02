import LottoController from './controller/LottoController.js';
import Input from './view/Input.js';
import Output from './view/Output.js';

class App {
  async run() {
    const controller = new LottoController({ input: Input, output: Output });
    await controller.run();
  }
}

export default App;
