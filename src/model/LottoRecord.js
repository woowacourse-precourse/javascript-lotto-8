class LottoRecord {
  #record = {
    three: {
      value: 0,
      prize: 5000,
    },
    four: {
      value: 0,
      prize: 50000,
    },
    five: {
      value: 0,
      prize: 1500000,
    },
    fiveBonus: {
      value: 0,
      prize: 30000000,
    },
    six: {
      value: 0,
      prize: 2000000000,
    },
  };
  #profit;

  getRecord() {
    return this.#record;
  }

  getProfit() {
    return this.#profit;
  }

  setProfit(value) {
    this.#profit = value;
  }
}

export default LottoRecord;
