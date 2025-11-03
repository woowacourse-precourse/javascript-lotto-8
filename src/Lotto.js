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
  }

  toString() { 
    return `[${this.#numbers.join(", ")}]`;
  }

  checkWinningStatus(winningNumbers, bonusNumber) { 
    let matchedNumberCount = 0;
    let isBonusNumberExist = false;
    let winningNumIdx = 0;
    for (const number of this.#numbers) { 
     if (number === bonusNumber) { 
       isBonusNumberExist = true;
       continue;
      }
      if (winningNumIdx < winningNumbers.length && number === winningNumbers[winningNumIdx]) {
        matchedNumberCount++;
        winningNumIdx++;
        continue;
      }
      while (winningNumIdx < winningNumbers.length && number > winningNumbers[winningNumIdx]) { 
        winningNumIdx++;
      }
    }
    return [matchedNumberCount, isBonusNumberExist];
  }
}

export default Lotto;
