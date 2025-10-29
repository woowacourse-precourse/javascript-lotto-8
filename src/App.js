import Input from './Input.js';

class App {
  async run() {
    const amount = await Input.readPurchaseAmount();
  }
}

export default App;
