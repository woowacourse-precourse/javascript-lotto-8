class Draw {
  winningNumbers;
  bonusNumber;

  constructor(winningNumbers, bonusNumber){
    this.#valdateWinningNumbers(winningNumbers);
    this.winningNumbers = this.#parseWinnigNumber(winningNumbers);

    this.#valdateBonusNumber(bonusNumber);
    this.bonusNumber = this.#parseBonusNumber(bonusNumber);
  }

  #valdateWinningNumbers(winningNumbers) {
  }

  #parseWinnigNumber(winningNumbers) {
    return winningNumbers.split(',')
      .map(number => Number(number));
  }

  #valdateBonusNumber(bonusNumber) {
  }

  #parseBonusNumber(bonusNumber) {
    return Number(bonusNumber)
  }
}

export default Draw;
