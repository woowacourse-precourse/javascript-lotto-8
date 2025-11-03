import { LOTTO_RANGE_NUMBER } from "./constants.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = [...numbers].sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_RANGE_NUMBER.LOTTO_NUMBER_COUNT)
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    if (new Set(numbers).size !== LOTTO_RANGE_NUMBER.LOTTO_NUMBER_COUNT)
      throw new Error("[ERROR] 로또 번호에 중복된 숫자가 있습니다.");
    for (const number of numbers) {
      if (
        !Number.isInteger(number) ||
        number < LOTTO_RANGE_NUMBER.MIN ||
        number > LOTTO_RANGE_NUMBER.MAX
      )
        throw new Error("[ERROR] 로또 번호의 범위가 맞지 않습니다.");
    }
  }

  // TODO: 추가 기능 구현
  getNumbers() {
    return [...this.#numbers];
  }
}
export default Lotto;
