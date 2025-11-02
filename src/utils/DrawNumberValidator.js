import { ERROR } from '../constants/Constants.js';

class DrawNumberValidator {
  validate(numbers) {
    this.validateLength(numbers);
    this.validateUnique(numbers);
    this.validateNumbers(numbers);
    this.validateRange(numbers);
  }

  validateLength(numbers) {
    if (numbers.length !== 6) throw new Error(ERROR.INVALID_NUMBER_LENGTH);
  }

  validateNumbers(numbers) {
    numbers.forEach((num) => {
      if (!num || num.trim() === '') throw new Error(ERROR.NOT_A_NUMBER);
      if (isNaN(Number(num))) throw new Error(ERROR.NOT_A_NUMBER);
      if (!Number.isInteger(Number(num))) throw new Error(ERROR.NOT_A_NUMBER);
    });
  }

  validateUnique(numbers) {
    const unique = new Set(numbers.map(Number));
    if (unique.size !== numbers.length) throw new Error(ERROR.NOT_UNIQUE);
  }

  validateRange(numbers) {
    numbers.forEach((num) => {
      if (Number(num) < 1 || Number(num) > 45)
        throw new Error(ERROR.INVALID_RANGE);
    });
  }
}

export default DrawNumberValidator;
