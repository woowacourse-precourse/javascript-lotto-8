class App {
  async run() {

  }

  #parsePurchaseAmount(input) {
    const amount = Number(input);
    this.#validateAmount(amount);
    return amount;
  }

  #validateAmount(amount) {
    if (Number.isNaN(amount) || amount <= 0) {
      throw new Error("[ERROR] 구입 금액은 양수여야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }

}

export default App;
