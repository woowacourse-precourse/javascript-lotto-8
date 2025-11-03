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

    if (new Set(numbers).size !== numbers.length) {
      throw new Error("[ERROR] 중복된 값이 있습니다.");
    }

    const isOutOfRange = numbers.some(num => num < 1 || num > 45);
    if (isOutOfRange) {
      throw new Error("[ERROR] 1부터 45 사이의 숫자만 가능합니다.");
    }

    const isNotNumber = numbers.some(num => typeof num !== "number" || isNaN(num));
    if (isNotNumber) {
      throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
    }
  }

  // TODO: 추가 기능 구현
  get numbers(){
    return this.#numbers;
  }
}

export default Lotto;
