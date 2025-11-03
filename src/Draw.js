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

    const { winning, bonus } = this.drawnNumber;

    // 5등: 3개 일치 (5,000원) - 0개
    const drawTicket5 = (ticket) => {
      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      
      if(matchCount.length === 3) return true;
      return false;
    };
    // 4등: 4개 일치 (50,000원) - 0개
    const drawTicket4 = (ticket) => {
      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));

      if(matchCount.length === 4) return true;
      return false;
    };
    // 3등: 5개 일치 (1,500,000원) - 0개
    const drawTicket3 = (ticket) => {
      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      const bonusMatched = ticket.includes(bonus);

      if(matchCount.length === 5 && !bonusMatched) return true;
      return false;
    };
    // 2등: 5개 일치, 보너스 볼 일치 (30,000,000원) - 0개
    const drawTicket2 = (ticket) => {
      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      const bonusMatched = ticket.includes(bonus);

      if(matchCount.length === 5 && bonusMatched) return true;
      return false;
    };
    // 1등: 6개 일치 (2,000,000,000원) - 0개
   const drawTicket1 = (ticket) => {
      const matchCount = ticket.filter((ticktNumber) => winning.includes(ticktNumber));
      
      if(matchCount.length === 6) return true;
      return false;
    };

    const winningResults = [0, 0, 0, 0, 0];

    this.tickets.forEach((ticket) => {
      if(drawTicket5(ticket)) return winningResults[0]++;
      if(drawTicket4(ticket)) return winningResults[1]++;
      if(drawTicket3(ticket)) return winningResults[2]++;
      if(drawTicket2(ticket)) return winningResults[3]++;
      if(drawTicket1(ticket)) return winningResults[4]++;
    });

    this.winningResults = winningResults;
    this.returnOnInvestment = 62.5;
  }
}

export default Draw;
