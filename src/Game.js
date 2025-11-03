import Lotto from './Lotto.js';
import { PRIZE_MONEY, RANK_KEYS, CORRECT_COUNT, GAME_PARAMETER } from './Constants.js';

class Game {
    #lottoes = [];
    #money;
    #result = Object.fromEntries(
        RANK_KEYS.map(key => [key, 0])
    );

    constructor(money) {
        this.#money = Number(money);
        const gameCount = this.#money / GAME_PARAMETER.MIN_INVESTMENT;

        for (let i = 0; i < gameCount; i += 1) {
            const lotto = new Lotto();
            this.#lottoes.push(lotto);
        }
    }

    getLottoes() {
        return this.#lottoes;
    }

    getResult(main, bonus) {
        const mainNumbers = main.split(GAME_PARAMETER.NUMBERS_DELIMITER).map(Number);
        const bonusNumber = Number(bonus);
        this.#getRank(mainNumbers, bonusNumber);

        return this.#result;
    }

    getPercent(rank) {
        const keys = Object.keys(rank);
        let prizeSum = 0;
        keys.forEach(key => {
            prizeSum += rank[key] * PRIZE_MONEY[key];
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
        if (count === CORRECT_COUNT.COUNT_THREE) return RANK_KEYS[0];
        if (count === CORRECT_COUNT.COUNT_FOUR) return RANK_KEYS[1];
        if (count === CORRECT_COUNT.COUNT_FIVE && correctBonus) return RANK_KEYS[3];
        if (count === CORRECT_COUNT.COUNT_FIVE) return RANK_KEYS[2];
        if (count === CORRECT_COUNT.COUNT_SIX) return RANK_KEYS[4];
        return undefined;
    }
}

export default Game;