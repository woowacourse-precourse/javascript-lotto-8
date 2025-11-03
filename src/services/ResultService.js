import {LottoResult} from '../models/LottoResult.js';

export const ResultService = {
    evaluateResults(tickets, winningNumbers, bonusNumber, purchaseAmount) {
        const result = new LottoResult();

        for (const ticket of tickets) {
            const match = ticket.countMatches(winningNumbers);
            const bonusMatched = ticket.hasNumber(bonusNumber);
            result.add(match, bonusMatched);
        }

        const stats = result.getStatistics();
        const totalPrize = result.getTotalPrize();
        const yieldRate = ((totalPrize / purchaseAmount) * 100).toFixed(1) + '%';

        return {stats, yield: yieldRate};
    },
};