class LottoRecord {
  #record = {
    three: {
      label: 3,
      value: 0,
      prize: 5000,
    },
    four: {
      label: 4,
      value: 0,
      prize: 50000,
    },
    five: {
      label: 5,
      value: 0,
      prize: 1500000,
    },
    fiveBonus: {
      label: 5,
      value: 0,
      prize: 30000000,
    },
    six: {
      label: 6,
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
