class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error("[ERROR] 로또 번호는 배열이어야 합니다.");
    }
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }

    const seen = new Set();
    for (const n of numbers) {
      if (!Number.isInteger(n)) {
        throw new Error("[ERROR] 로또 번호는 정수여야 합니다.");
      }
      if (n < 1 || n > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이여야 합니다.");
      }
      if (seen.has(n)) {
        throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
      }
      seen.add(n);
    }
  }

  getNumbers() {
    return [...this.#numbers];
  }
}

export default Lotto;