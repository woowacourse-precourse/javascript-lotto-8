class Cost {
  #cost;

  constructor(cost) {
    this.#cost = this.#parse(cost);
  }

  #parse(cost){
    const result = Number(cost);

    return result;
  }

  get cost() {
    return this.#cost;
  }
}

export default Cost;