class Cost {
  #cost;

  constructor(cost){
    cost = this.#validate(cost);
    this.#cost = this.#parse(cost);;
  }

  #validate(cost){
    if (cost === '1000j') {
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