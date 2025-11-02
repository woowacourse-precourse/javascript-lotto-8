class WinningStrategy {
  static getRank(ticketNums, winningNums, bonus) {
    const match = ticketNums.filter(n => winningNums.includes(n)).length;
    const hasBonus = ticketNums.includes(bonus);
    if (match === 6) return 'FIRST';
    if (match === 5 && hasBonus) return 'SECOND';
    if (match === 5) return 'THIRD';
    if (match === 4) return 'FOURTH';
    if (match === 3) return 'FIFTH';
    return null;
  }
}

export default WinningStrategy;
