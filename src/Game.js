import Lotto from './Lotto.js';

class Game {
    #lottoes = [];
    #money;
    #result = {
        '3개 일치': 0,
        '4개 일치': 0,
        '5개 일치': 0,
        '5개 일치, 보너스 볼 일치': 0,
        '6개 일치': 0,
    };

    static #prize = {
        '3개 일치': 5000,
        '4개 일치': 50000,
        '5개 일치': 1500000,
        '5개 일치, 보너스 볼 일치': 30000000,
        '6개 일치': 2000000000,
    };

    constructor(money) {
        this.#money = Number(money);
        const gameCount = this.#money / 1000;

        for (let i = 0; i < gameCount; i += 1) {
            const lotto = new Lotto();
            this.#lottoes.push(lotto);
        }
    }

    getLottoes() {
        return this.#lottoes;
    }

    getResult(main, bonus) {
        const mainNumbers = main.split(',').map(Number);
        const bonusNumber = Number(bonus);
        this.#getRank(mainNumbers, bonusNumber);

        return this.#result;
    }

    getPercent(rank) {
        const keys = Object.keys(rank);
        let prizeSum = 0;
        keys.forEach(key => {
            prizeSum += rank[key] * Game.#prize[key];
        })

        const percent = ((prizeSum / this.#money) * 100).toFixed(1);
        return percent;
    }

    #getRank(mainNumbers, bonusNumber) {
        this.#lottoes.forEach(lotto => {
            const lottoNumbers = lotto.getNumbers();
            const includeList = mainNumbers.filter(number => lottoNumbers.includes(number));
            const includeCount = includeList.length;
            const correctBonus = lottoNumbers.includes(bonusNumber);
            const index = this.#sortRank(includeCount, correctBonus);
            if (index !== undefined) this.#result[index] += 1;
        })
    }

    #sortRank(count, correctBonus) {
        if (count === 3) return '3개 일치';
        if (count === 4) return '4개 일치';
        if (count === 5 && correctBonus) return '5개 일치, 보너스 볼 일치';
        if (count === 5) return '5개 일치';
        if (count === 6) return '6개 일치';
        return;
    }
}

export default Game;