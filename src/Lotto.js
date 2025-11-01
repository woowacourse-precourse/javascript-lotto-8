import { Random } from '@woowacourse/mission-utils';

class Lotto {
  #numbers;

  constructor(numbers) {
    const finalNumbers = numbers ?? this.#randomPicker();
    this.#validate(finalNumbers);
    this.#numbers = finalNumbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
    }
  }

  getNumbers() {
    return this.#numbers;
  }

  #randomPicker() {
    let numbers = [];
    for (let i = 0; i < 6; i += 1) {
      numbers.push(Random.pickUniqueNumbersInRange(1, 45, 6));
    }

    return numbers;
  }
}

export default Lotto;
