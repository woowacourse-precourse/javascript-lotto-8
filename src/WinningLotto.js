import {RANK} from "./constants.js";

class WinningLotto {
    constructor(winningNumbers, bonusNumber) {
        this.winningNumbers = winningNumbers;
        this.bonusNumber = bonusNumber;
    }

    getWinningNumbers() {
        return this.winningNumbers;
    }

    getBonusNumber() {
        return this.bonusNumber;
    }

    compare(lotto) {
        const lottoNumbers = lotto.getNumbers();
        const matchCount = lottoNumbers.filter((num) =>
            this.winningNumbers.includes(num)
        ).length;

        const hasBonus = lottoNumbers.includes(this.bonusNumber);

        if (matchCount === RANK.FIRST.match) return RANK.FIRST;
        if (matchCount === RANK.SECOND.match && hasBonus) return RANK.SECOND;
        if (matchCount === RANK.THIRD.match && !hasBonus) return RANK.THIRD;
        if (matchCount === RANK.FOURTH.match) return RANK.FOURTH;
        if (matchCount === RANK.FIFTH.match) return RANK.FIFTH;
        return null;
    }
}

export default WinningLotto;