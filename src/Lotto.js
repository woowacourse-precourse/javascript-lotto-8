// 사용자로부터 로또 번호를 입력받아 검증하는 Lotto 클래스
class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    this.#validateNumberRange(numbers);
  }

  #validateNumberRange(numbers) {
    const isValidRange = numbers.every(
      (number) => number >= 1 && number <= 45
    )
    if (!isValidRange) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }


}

export default Lotto;