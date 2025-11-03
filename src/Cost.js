class Cost {
  #cost;

  constructor(cost){
    cost = this.#validate(cost);
    this.#cost = this.#parse(cost);;
  }

  #isNumber(value){
    return !Number.isNaN(Number(value))
  }

  #validate(cost){
    if (!this.#isNumber(cost)) {
      throw Error('문자열 포함안됨');
    }

    return cost;
  }

  #parse(cost){
    return Number(cost);
  }

  get cost() {
    return this.#cost;
  }
}

export default Cost;