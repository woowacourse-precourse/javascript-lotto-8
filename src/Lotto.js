class Lotto {
  #numbers;

  static PRICE = 1000;

  static NUMBER_COUNT = 6;

  static NUMBER_RANGE_MIN = 1;

  static NUMBER_RANGE_MAX = 45;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
    const numberSet = new Set(numbers);
    if (numberSet.size !== numbers.length) {
      throw new Error("[ERROR] 로또 번호에 중복된 숫자가 있습니다.");
    }

    numbers.every((number) => {
      if (number < Lotto.NUMBER_RANGE_MIN || number > Lotto.NUMBER_RANGE_MAX)
        throw new Error("[ERROR] 로또 번호는 1~45 범위 내의 숫자여야 합니다.");
      return true;
    });
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
