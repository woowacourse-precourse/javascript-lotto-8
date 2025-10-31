class LottoCalculator {
  calculateWin(lottos, winNumberArray, bonusNumber, lottoRecord) {
    for (const lotto of lottos) {
      const lottoNumbers = lotto.getLottoNumbers();
      const overlapCount = lottoNumbers.filter((number) => winNumberArray.includes(number)).length;
      const isBonusBallAdded = lottoNumbers.includes(bonusNumber);

      const record = lottoRecord.getRecord();

      switch (overlapCount) {
        case 3:
          record.three.value += 1;
          break;
        case 4:
          record.four.value += 1;
          break;
        case 5:
          if (isBonusBallAdded) {
            record.fiveBonus.value += 1;
          } else {
            record.five.value += 1;
          }
          break;
        case 6:
          record.six.value += 1;
      }
    }
  }

  calculateProfit(purchaseAmount, lottoRecord) {
    const record = lottoRecord.getRecord();
    const profit = Object.values(record).reduce((acc, cur) => acc + cur.prize * cur.value, 0);
    const profitRate = Math.round((profit / purchaseAmount) * 10000) / 100;
    return profitRate;
  }
}

export default LottoCalculator;
