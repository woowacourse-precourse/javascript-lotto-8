class Cost {
  #cost;
  #count;

  constructor(cost){
    cost = this.#validate(cost);
    const parsedValue = this.#parse(cost);

    this.#cost = parsedValue.cost;
    this.#count = parsedValue.count;
  }

  #isNumber(value){
    return !Number.isNaN(Number(value))
  }

  #validate(cost){
    if (!this.#isNumber(cost)) {
      throw Error('문자열 포함안됨');
    }

    const remainder = Number(cost) % 1000;
    if (remainder) {
      throw Error('1000원 단위로 입력 필요');
    }

    return cost;
  }

  #parse(cost){
    cost = Number(cost);
    const count = cost / 1000;

    return { cost, count };
  }

  get cost() {
    return this.#cost;
  }

  get count() {
    return this.#count;
  }
}

export default Cost;