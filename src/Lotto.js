class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  /**
   * @param {Array} numbers
   */
  #validate(numbers) {

    if (numbers.length !== 6) {
      throw new Error(
        '[ERROR] 로또 번호는 6개여야 합니다.'
      );
    }

    for (let i = 0; i<6; i++) {
      if (numbers[i] < 1 || numbers[i] > 45)
        throw new Error('[ERROR] 로또 번호의 범위는 1 ~ 45 입니다.');
    }
  }

  getNums() {
    return this.#numbers;
  }
}

export default Lotto;
