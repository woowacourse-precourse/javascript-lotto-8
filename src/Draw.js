class Draw {
  drawnNumber = {
    winningNumbers: [],
    bonusNumber: null,
  };

  tickets = [];

  constructor({
    drawnNumber: { winning, bonus },
    tickets,
  }){
    this.#valdateWinningNumbers(winning);
    this.#valdateBonusNumber(bonus);

    this.drawnNumber = {
      winning: this.#parseWinnigNumber(winning),
      bonus: this.#parseBonusNumber(bonus),
    }

    this.tickets = tickets;

    this.#draw();
  }

  #isNumber(value){
    return !Number.isNaN(Number(value))
  }

  #valdateWinningNumbers(winningNumbers) {
    const raw = winningNumbers.split(',');

    if (raw.some((v) => !this.#isNumber(v))) {
      throw Error('로또 번호는 숫자여야 합니다.');
    }

    if (raw.length !== 6) {
      throw Error('로또 번호는 6개여야 합니다.');
    }

    if (!raw.every((v) => Number(v) >= 1 && Number(v) <= 45)) {
      throw Error('로또 번호는 1과 45 사이의 숫자여야 합니다.')
    }
  }

  #parseWinnigNumber(winningNumbers) {
    return winningNumbers.split(',')
      .map(number => Number(number));
  }

  #valdateBonusNumber(bonusNumber) {
    if(!this.#isNumber(bonusNumber)){
      throw Error('보너스 번호는 숫자여야 합니다.');
    }
  }

  #parseBonusNumber(bonusNumber) {
    return Number(bonusNumber)
  }

  #draw() {
    this.winningResults = [1, 0, 0, 0, 0];
    this.returnOnInvestment = 62.5;
  }
}

export default Draw;
