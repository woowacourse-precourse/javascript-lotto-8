import { LOTTO } from '../constant';

class Money {
  #amount;

  /**
   *
   * @param {string | number} amount
   */
  constructor(amount) {
    this.#amount = Number(amount);
  }

  // Money 객체 생성을 위한 팩토리 메서드
  static of(amount) {
    return new Money(amount);
  }

  countOf() {
    return this.#amount / LOTTO.PRICE;
  }
}

export default Money;
