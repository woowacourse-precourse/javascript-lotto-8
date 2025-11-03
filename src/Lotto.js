import { LOTTO_RULES, ERROR_MESSAGES, WINNING_RANKS } from "./Constants";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_RULES.NUMBER_COUNT) {
      throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.INVALID_NUMBER_COUNT}`);
    }

    if (new Set(numbers).size !== LOTTO_RULES.NUMBER_COUNT) {
      throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.DUPLICATE_NUMBERS}`);
    }

    if (numbers.some(n => n < LOTTO_RULES.MIN_NUMBER || n > LOTTO_RULES.MAX_NUMBER)) {
      throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.OUT_OF_RANGE}`);
    }
  }

  getNumbers() {
    return this.#numbers.#numbers;
  }

  calculateRank(winningLotto, bonusNumber) {
    const winningNumbers = winningLotto.getNumbers();

    const matchCount = this.#numbers.filter(number =>
      winningNumbers.includes(number)
    ).length;

    const hasBonus = this.#numbers.includes(bonusNumber);

    if (matchCount === WINNING_RANKS.FIRST.match) {
      return WINNING_RANKS.FIRST.name;
    }
    if (matchCount === WINNING_RANKS.SECOND.match && hasBonus) {
      return WINNING_RANKS.SECOND.name;
    }
    if (matchCount === WINNING_RANKS.THIRD.match) {
      return WINNING_RANKS.THIRD.name;
    }
    if (matchCount === WINNING_RANKS.FOURTH.match) {
      return WINNING_RANKS.FOURTH.name;
    }
    if (matchCount === WINNING_RANKS.FIFTH.match) {
      return WINNING_RANKS.FIFTH.name;
    }
    return WINNING_RANKS.NONE.name;
  }

}

export default Lotto;
