class WinningNum {
  #numbers;
  #bonusNumber;

  constructor(numbers) {
    this.#validateNum(numbers);
    this.#numbers = numbers;
  }

  #validateNum(numbers) {
    if (numbers.some(isNaN)) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }
    if (!numbers.every((num) => num >= 1 && num <= 45)) {
      throw new Error("[ERROR] 당첨 번호는 1~45 범위의 숫자여야 합니다.");
    }
    if (new Set(numbers).size !== numbers.length) {
      throw new Error("[ERROR] 당첨 번호에 중복된 숫자가 있으면 안 됩니다.");
    }
  }

  #validateBonusNumber(bonusNum) {
    if (isNaN(bonusNum)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
    if (bonusNum < 1 || bonusNum > 45) {
      throw new Error("[ERROR] 보너스 번호는 1~45 범위의 숫자여야 합니다.");
    }
    if (this.#numbers.includes(bonusNum)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }

  setBonusNum(n) {
    this.#validateBonusNumber(n);
    this.#bonusNumber = n;
  }

  getNumbers() {
    return this.#numbers;
  }
  getBonusNumber() {
    return this.#bonusNumber;
  }
}

export default WinningNum;
