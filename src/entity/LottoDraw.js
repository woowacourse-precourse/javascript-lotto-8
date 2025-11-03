class LottoDraw {
  #drawNumbers;
  #bonusNumber;

  constructor(drawNumbers, bonusNumber) {
    this.#drawNumbers = drawNumbers;
    this.#bonusNumber = bonusNumber;
  }

  match(lotto) {
    const lottoNumbers = lotto.getNumbers();
    const matchCount = this.#countMatches(lottoNumbers);
    const hasBonus = this.#hasBonusNumber(lottoNumbers);

    return { matchCount, hasBonus };
  }

  #countMatches(lottoNumbers) {
    return lottoNumbers.filter((x) => this.#drawNumbers.includes(x)).length;
  }

  #hasBonusNumber(lottoNumbers) {
    return lottoNumbers.includes(this.#bonusNumber);
  }

  getDrawNumbers() {
    return this.#drawNumbers;
  }

  getBonusNumber() {
    return this.#bonusNumber;
  }
}

export default LottoDraw;
