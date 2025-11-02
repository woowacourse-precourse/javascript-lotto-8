import { REWARD_RANK } from "../Constant/Constant.js";

class Statistics {
    #winningNumbersLength;
    #lottoCount;
    #history;

    constructor(lottos, winningNumbers) {
        this.lottos = lottos;
        this.winningNumbers = winningNumbers.map((num) => Number(num));
        this.#winningNumbersLength = this.winningNumbers.length;
        this.#lottoCount = this.lottos.length;
        this.#history = new Array(REWARD_RANK).fill(0);
    }

    #hasbonusNumber(lotto) {
        const bonusNumber = this.winningNumbers[this.#winningNumbersLength - 1];
        return lotto.includes(bonusNumber);
    }

    #correctNumber(lotto) {
        let count = 0;
        for(let i = 0; i < this.#winningNumbersLength - 1; i++) {
            if (lotto.includes(this.winningNumbers[i])) count += 1;  
        }
        return count;
    }

    #comparison(lotto) {
        const correct = this.#correctNumber(lotto);
        const isCorrectBonus = this.#hasbonusNumber(lotto);

        console.log('lotto:', lotto, 'correct:', correct, 'bonus:', isCorrectBonus);

        if (correct === 3) this.#history[0] += 1
        if (correct === 4) this.#history[1] += 1
        if (correct === 5 && !isCorrectBonus) this.#history[2] += 1
        if (correct === 5 && isCorrectBonus) this.#history[3] += 1
        if (correct === 6) this.#history[4] += 1
    }

    allComparision() {
        for (let i = 0; i < this.#lottoCount; i++) {
            this.#comparison(this.lottos[i]);
        }
        return this.#history;
    }    
}

export default Statistics;