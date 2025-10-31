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
}

export default LottoCalculator;
