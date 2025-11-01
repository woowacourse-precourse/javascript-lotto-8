import { LOTTO } from '../constant';
import { isDivided, isPositiveInteger } from '../utils/validate';

class Money {
  #amount;

  /**
   *
   * @param {string | number} amount
   */
  constructor(amount) {
    Money.#validateAmount(amount);
    this.#amount = Number(amount);
  }

  // Money 객체 생성을 위한 팩토리 메서드
  static of(amount) {
    return new Money(amount);
  }

  static #validateAmount(amount) {
    if (!isPositiveInteger(amount)) throw new Error('[ERROR]');
    if (!isDivided(amount, LOTTO.PRICE)) throw new Error('[ERROR]');
  }

  countOf() {
    return this.#amount / LOTTO.PRICE;
  }
}

export default Money;
