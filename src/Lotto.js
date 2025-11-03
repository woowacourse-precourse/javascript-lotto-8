import { Console, Random } from "@woowacourse/mission-utils";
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
    if (!numbers.every((n) => Number.isInteger(n))) {
      throw new Error("[ERROR] 로또 번호는 정수여야 합니다.");
    }
    if (numbers.some((n) => n < 1 || n > 45)) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    const LOTTO_SET = new Set(numbers);
    if (LOTTO_SET.size !== numbers.length) {
      throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
    }
  }

  // 외부 변경 방지 위해 복사본 반환
  /**
   * @returns {number[]}
   */
  get numbers() {
    return [...this.#numbers];
  }
  /**
   * @param {number[]} winningNumbers
   * @returns {number}
   */
  matchCount(winningNumbers) {
    const WINNING_SET = new Set(winningNumbers);
    return this.#numbers.filter((n) => WINNING_SET.has(n)).length;
  }
  /**
   * @param {number} bonus
   * @returns {boolean}
   */
  hasBonus(bonus) {
    return this.#numbers.includes(bonus);
  }
}

export default Lotto;
