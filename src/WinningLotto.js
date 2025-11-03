class WinningLotto {
  #numbers;
  #bonusNumber;

  constructor(numbers, bonusNumber) {
    this.#validate(numbers, bonusNumber);
    this.#numbers = numbers;
    this.#bonusNumber = bonusNumber;
  }

  #validate(numbers, bonusNumber) {
    this.#validateNumbers(numbers);
    this.#validateBonusNumber(bonusNumber, numbers);
  }

  #validateNumbers(numbers) {
    this.#validateNumbersLength(numbers);
    this.#validateNumbersRange(numbers);
    this.#validateNumbersUniqueness(numbers);
  }

  #validateNumbersLength(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 당첨 번호는 6개여야 합니다.');
    }
  }

  #validateNumbersRange(numbers) {
    const validRange = numbers.every((num) => num >= 1 && num <= 45);
    if (!validRange) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  #validateNumbersUniqueness(numbers) {
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error('[ERROR] 로또 번호는 중복되지 않아야 합니다.');
    }
  }

  #validateBonusNumber(bonusNumber, numbers) {
    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }

    if (numbers.includes(bonusNumber)) {
      throw new Error(
        '[ERROR] 보너스 번호는 당첨 번호와 중복되지 않아야 합니다.'
      );
    }
  }

  getNumbers() {
    return [...this.#numbers].sort((a, b) => a - b);
  }

  getBonusNumber() {
    return this.#bonusNumber;
  }
}

export default WinningLotto;
