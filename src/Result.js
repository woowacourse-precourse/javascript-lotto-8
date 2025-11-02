import {RANK} from "./constants.js";

class Result {
    constructor(lottos, winningLotto, purchaseAmount) {
        this.lottos = lottos;
        this.winningLotto = winningLotto;
        this.purchaseAmount = purchaseAmount;
        this.results = this.#calculateResults();
    }

    #calculateResults() {
        const result = Object.fromEntries(Object.values(RANK).map((r) => [r.label, 0]));
        this.lottos.forEach((lotto) => {
            const rank = this.winningLotto.compare(lotto);
            if (!rank) return;
            result[rank.label] += 1;
        });
        return result;
    }

    getEarnings() {
        return Object.entries(this.results).reduce((sum, [label, count]) => {
            const rank = Object.values(RANK).find((r) => r.label === label);
            return sum + rank.prize * count;
        }, 0);
    }

    getProfitRate() {
        const rate = (this.getEarnings() / this.purchaseAmount) * 100;
        return rate.toFixed(1);
    }

    getResults() {
        return this.results;
    }
}

export default Result;