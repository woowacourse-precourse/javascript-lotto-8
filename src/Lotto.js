class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
    }

    const set = new Set(numbers);
    if (set.size !== numbers.length) {
      throw new Error('[ERROR] 로또 번호는 중복 없이 1부터 45 사이의 숫자여야 합니다.');
    }

    if (numbers.some((number) => !Number.isInteger(number) || number < 1 || number > 45)) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  countMatchingNumbers(winningNumbers) {
    return this.#numbers.filter((number) => winningNumbers.includes(number)).length;
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
