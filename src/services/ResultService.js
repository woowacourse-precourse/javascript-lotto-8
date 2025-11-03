import {LottoResult} from '../models/LottoResult.js';

export const ResultService = {
    evaluateResults(tickets, winningNumbers, bonusNumber) {
        const result = new LottoResult();

        for (const ticket of tickets) {
            const match = ticket.countMatches(winningNumbers);
            const bonusMatched = ticket.hasNumber(bonusNumber);
            result.add(match, bonusMatched);
        }

        return result;
    },
};