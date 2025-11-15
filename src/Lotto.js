import { ERROR_MESSAGE, LOTTO_RULES } from './Constant.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_RULES.NUMBERS_COUNT) {
      throw new Error(ERROR_MESSAGE.INVALID_WINNING_NUMBER_COUNT);
    }

    const isOutOfRange = numbers.some(
      (number) =>
        isNaN(number) ||
        number < LOTTO_RULES.MIN_NUMBER ||
        number > LOTTO_RULES.MAX_NUMBER,
    );
    if (isOutOfRange) {
      throw new Error(ERROR_MESSAGE.INVALID_NUMBER_RANGE);
    }

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error(ERROR_MESSAGE.DUPLICATE_WINNING_NUMBERS);
    }
  }

  getNumbers() {
    return [...this.#numbers].sort((a, b) => a - b);  
  }

  match(winningNumbers) {
    const matchedCount = this.#numbers.filter((number) =>
      winningNumbers.includes(number),
    ).length;

    return matchedCount;
  }

  hasBonus(bonusNumber) {
    return this.#numbers.includes(bonusNumber);
  }
}

export default Lotto;