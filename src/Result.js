import {RANK} from "./constants.js";

class Result {
    constructor(lottos, winningLotto, purchaseAmount) {
        this.lottos = lottos;
        this.winningLotto = winningLotto;
        this.purchaseAmount = purchaseAmount;
        this.results = this.calculateResults();
    }

    calculateResults() {
        const result = {
            [RANK.FIRST.label]: 0,
            [RANK.SECOND.label]: 0,
            [RANK.THIRD.label]: 0,
            [RANK.FOURTH.label]: 0,
            [RANK.FIFTH.label]: 0,
        };

        this.lottos.forEach((lotto) => {
            const rank = this.winningLotto.compare(lotto);
            if (rank) result[rank.label] += 1;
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
        const earnings = this.getEarnings();
        return ((earnings / this.purchaseAmount) * 100).toFixed(1);
    }

    getResults() {
        return this.results;
    }
}

export default Result;