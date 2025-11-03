class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
    if (new Set([...numbers]).size !== 6) {
      throw new Error("[ERROR] 로또 번호에 중복이 있습니다.");
    }
  }

  // TODO: 추가 기능 구현
  getNumbers() {
    return [...this.#numbers];
  }

  getMatchCount(winningNumbers, bonusNumber) {
    let matchCount = 0;
    for (let lottoNum of this.#numbers) {
      if (winningNumbers.includes(lottoNum)) matchCount++;
    }
    if (matchCount === 5 && this.#numbers.includes(bonusNumber)) {
      return `${matchCount}+bonus`;
    }
    return matchCount;
  }
}

export default Lotto;
