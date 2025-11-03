import { WINNING_RANKS } from './Constants.js';

const StatisticsCalculator = {
    calculateResults(lottos, winningLotto, bonusNumber) {
        const results = {
            [WINNING_RANKS.FIRST.name]: 0,
            [WINNING_RANKS.SECOND.name]: 0,
            [WINNING_RANKS.THIRD.name]: 0,
            [WINNING_RANKS.FOURTH.name]: 0,
            [WINNING_RANKS.FIFTH.name]: 0,
        };

        lottos.forEach(lotto => {
            const rank = lotto.calculateRank(winningLotto, bonusNumber);
            if (rank !== WINNING_RANKS.NONE.name) {
                results[rank] += 1;
            }
        });

        return results;
    },

    calculateProfitRate(results, purchaseAmount) {
        let totalPrize = 0;

        Object.values(WINNING_RANKS).forEach(rankInfo => {
            if (rankInfo.name !== WINNING_RANKS.NONE.name) {
                totalPrize += results[rankInfo.name] * rankInfo.prize;
            }
        });

        const profitRate = (totalPrize / purchaseAmount) * 100;

        return Math.round(profitRate * 10) / 10;
    },
};

export default StatisticsCalculator;