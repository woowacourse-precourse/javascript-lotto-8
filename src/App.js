import IOService from "./IOService.js";

class App {
  async run() {
    const purchaseAmountInput = await IOService.getPurchaseAmountInput();
  }
}

export default App;
