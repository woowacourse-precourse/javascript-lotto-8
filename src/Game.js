import Lotto from './Lotto.js';

class Game {
    #lottoes = []
    #result = {
        '3개 일치': 0,
        '4개 일치': 0,
        '5개 일치': 0,
        '5개 일치, 보너스 볼 일치': 0,
        '6개 일치': 0,
    };

    constructor(money) {
        const gameCount = money / 1000;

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
        this.#lottoes.forEach(lotto => {
            const lottoNumbers = lotto.getNumbers();
            const count = mainNumbers.filter(number => lottoNumbers.includes(number)).length;
            const correctBonus = lottoNumbers.includes(bonusNumber);
            const answer = this.#sortRank(count, correctBonus);
            if (answer !== undefined) this.#result[answer] += 1;
        })
        return this.#result;
    }

    #sortRank(count, correctBonus) {
        if (count === 3) return '3개 일치';
        if (count === 4) return '4개 일치';
        if (count === 5) return '5개 일치';
        if (count === 5 && correctBonus) return '5개 일치, 보너스 볼 일치';
        if (count === 6) return '6개 일치';
        return;
    }
}

export default Game;