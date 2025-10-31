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

    if(numbers.some(number => Number.isNaN(number))){
      throw new Error("[ERROR] 로또 번호는 숫자여야 합니다.");
    }

    if(numbers.some(number => number < 1 || number > 45)){
      throw new Error("ERROR] 로또 번호는 1 이상 45 이하의 숫자여야 합니다.");
    }

    if(new Set(numbers).size !== 6){
      throw new Error("[ERROR] 로또 번호는 서로 중복되선 안됩니다.");
    }
  }

  static validateBonusNumber = (bonusNumber, winningNumbers) => {
    if(Number.isNaN(bonusNumber)){
        throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }

    if(1 > bonusNumber || 45 < bonusNumber){
      throw new Error("[ERROR] 보너스 번호는 1 이상 45 이하의 숫자여야 합니다.");
    }

    if(winningNumbers.includes(bonusNumber)){
      throw new Error("[ERROR] 보너스 번호와 당첨 번호는 중복되선 안됩니다.");
    }
  }

  getLottoNumbers = () => {
    return this.#numbers;
  }
}

export default Lotto;
