export default class Lotto {
  #numbers;

  constructor(numbers) {
    this.#numbers = new Set([...numbers].sort((a, b) => a - b));
  }

  // Lotto 객체 생성을 위한 팩토리 메서드
  static of(numbers) {
    return new Lotto(numbers);
  }

  getNumbers() {
    return [...this.#numbers];
  }

  hasNumber(number) {
    return this.#numbers.has(number);
  }

  calculateMatchCount(otherNumbers) {
    return otherNumbers.filter((value) => this.hasNumber(value)).length;
  }
}
