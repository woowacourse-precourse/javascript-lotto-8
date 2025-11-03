import {RANKS} from '../constants/index.js';

const emptyCounts = () => ({
    FIRST: 0, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 0,
});

const evaluateRank = (matchCount, bonusMatched) => {
    if (matchCount === 6) {
        return 'FIRST';
    }
    if (matchCount === 5 && bonusMatched) {
        return 'SECOND';
    }
    if (matchCount === 5) {
        return 'THIRD';
    }
    if (matchCount === 4) {
        return 'FOURTH';
    }
    if (matchCount === 3) {
        return 'FIFTH';
    }
    return null;
};

export class LottoResult {
    #counts;

    constructor() {
        this.#counts = emptyCounts();
    }

    add(matchCount, bonusMatched) {
        const rank = evaluateRank(matchCount, bonusMatched);
        if (rank) {
            this.#counts[rank] += 1;
        }
    }

    getCounts() {
        return {...this.#counts};
    }

    getTotalPrize() {
        let sum = 0;
        for (const info of RANKS) {
            const id = info.id;
            const count = this.#counts[id] ?? 0;
            sum += info.prize * count;
        }
        return sum;
    }
}