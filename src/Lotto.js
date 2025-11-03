class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }

    if ([...(new Set(numbers))].length !== 6) {
      throw new Error("[ERROR] 로또 번호는 중복되지 않는 숫자 6개여야 합니다.");
    }
  }

  get numbers() {
    return this.#numbers;
  }
}

export default Lotto;
