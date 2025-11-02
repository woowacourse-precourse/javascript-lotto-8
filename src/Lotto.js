import { Random } from '@woowacourse/mission-utils';

class Lotto {
  #numbers;

  constructor(numbers) {
    const finalNumbers = numbers ?? this.#randomPicker();
    this.#validate(finalNumbers);
    finalNumbers.sort((a, b) => a - b);
    this.#numbers = finalNumbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
    }

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 중복될 수 없습니다.');
    }
  }

  getNumbers() {
    return this.#numbers;
  }

  #randomPicker() {
    const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
    return numbers;
  }
}

export default Lotto;
