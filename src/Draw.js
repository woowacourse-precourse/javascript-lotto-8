class Draw {
  drawnNumber = {
    winningNumbers: [],
    bonusNumber: null,
  };

  tickets = [];

  places = {
    // 5등: 3개 일치 (5,000원) - 0개
    5: (ticket) => {
      const { winning, bonus } = this.drawnNumber;

      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));

      if(matchCount.length === 3) return true;
      return false;
    },
    // 4등: 4개 일치 (50,000원) - 0개
    4: (ticket) => {
      const { winning, bonus } = this.drawnNumber;

      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));

      if(matchCount.length === 4) return true;
      return false;
    },
    // 3등: 5개 일치 (1,500,000원) - 0개
    3: (ticket) => {
      const { winning, bonus } = this.drawnNumber;

      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      const bonusMatched = ticket.includes(bonus);

      if(matchCount.length === 5 && !bonusMatched) return true;
      return false;
    },
    // 2등: 5개 일치, 보너스 볼 일치 (30,000,000원) - 0개
    2: (ticket) => {
      const { winning, bonus } = this.drawnNumber;

      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      const bonusMatched = ticket.includes(bonus);

      if(matchCount.length === 5 && bonusMatched) return true;
      return false;
    },
    // 1등: 6개 일치 (2,000,000,000원) - 0개
    1: (ticket) => {
      const { winning, bonus } = this.drawnNumber;

      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));

      if(matchCount.length === 6) return true;
      return false;
    },
  }
  prizes = {
    5: 5000, 4: 50000, 3: 1500000, 2: 30000000, 1: 2000000000,
  };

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

  calculateWinningResults () {
    const winningResults = [0, 0, 0, 0, 0];

    this.tickets.forEach((ticket) => {
      winningResults.forEach((_, index) => {
        const place = this.places[winningResults.length - index];
        if (!place) return;
        if (place(ticket)) return winningResults[index]++;
      });
    });

    this.winningResults = winningResults;
  }

  calculateReturnOnInvestment() {
    const { prizes } = this;
    const { winningResults } = this;

    const prize = winningResults.reduce((acc, result, index) =>
      acc + (result * prizes[(winningResults.length - index)])
    , 0);
    const cost = this.tickets.length * 1000;

    this.returnOnInvestment = prize / cost * 100;
  }

  #draw() {
    this.calculateWinningResults();
    this.calculateReturnOnInvestment();
  }
}

export default Draw;
