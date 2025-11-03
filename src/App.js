import InputView from "./view/InputView.js";

class App {
  async run() {
    const purchaseAmount = await InputView.readPurchaseAmount();
  }
}

export default App;
