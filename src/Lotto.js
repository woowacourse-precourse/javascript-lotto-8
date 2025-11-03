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
    const v = new Array(46).fill(false);
    for (const number of numbers) { 
      if (Number.isNaN(number) || Number.isNaN(Number(number))) { 
        throw new Error("[ERROR] 로또 번호는 정수여야 합니다.");
      }
      if (v[number]) { 
        throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
      }
    v[number] = true;
    }
  }

  toString() { 
    return `[${this.#numbers.join(", ")}]`;
  }

  checkWinningStatus(winningNumbers, bonusNumber) { 
    let matchedNumberCount = 0;
    let isBonusNumberExist = false;
    matchedNumberCount = this.#numbers.filter(num => winningNumbers.includes(num)).length;
    isBonusNumberExist = this.#numbers.includes(bonusNumber);
    return [matchedNumberCount, isBonusNumberExist];
  }
}

export default Lotto;
