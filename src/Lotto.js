class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    // 개수 검증
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }

    // 중복 검증
    const unique = new Set(numbers);
    if (unique.size !== numbers.length) {
      throw new Error("[ERROR] 로또 번호에 중복된 숫자가 있습니다.");
    }

    // 범위 검증
    const isOutOfRange = numbers.some((num) => num < 1 || num > 45);
    if (isOutOfRange) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
  }

  // TODO: 추가 기능 구현
  getSortedNumbers() {
    return [...this.#numbers].sort((a, b) => a - b);
  }

  calculateRank(winningNumbers, bonusNumber) {
    const matchCount = this.#numbers.filter((num) =>
      winningNumbers.includes(num)
    ).length;

    const hasBonus = this.#numbers.includes(bonusNumber);

    if (matchCount === 6) return 1;
    if (matchCount === 5 && hasBonus) return 2;
    if (matchCount === 5) return 3;
    if (matchCount === 4) return 4;
    if (matchCount === 3) return 5;
    return 0; // 꽝
  }
}

export default Lotto;
