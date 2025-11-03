import {ResultService} from '../src/services/ResultService.js';
import {Lotto} from '../src/models/Lotto.js';

describe('당첨 결과 계산', () => {
    test('일치 개수와 보너스에 따라 등수를 집계한다.', () => {
        const winning = [1, 2, 3, 4, 5, 6];
        const bonus = 7;
        const purchaseAmount = 6000;

        const tickets = [
            new Lotto([1, 2, 3, 4, 5, 6]),    // 1등
            new Lotto([1, 2, 3, 4, 5, 7]),    // 2등
            new Lotto([1, 2, 3, 4, 5, 8]),    // 3등
            new Lotto([1, 2, 3, 4, 8, 9]),    // 4등
            new Lotto([1, 2, 3, 7, 8, 9]),    // 5등
            new Lotto([10, 11, 12, 13, 14, 15]) // 낙첨
        ];

        const result = ResultService.evaluateResults(tickets, winning, bonus, purchaseAmount);

        expect(result.stats).toHaveLength(5);

        // 5등부터 1등 순서로 검증
        expect(result.stats[0].count).toBe(1); // 5등
        expect(result.stats[1].count).toBe(1); // 4등
        expect(result.stats[2].count).toBe(1); // 3등
        expect(result.stats[3].count).toBe(1); // 2등
        expect(result.stats[4].count).toBe(1); // 1등

        const expectedPrize = 2000000000 + 30000000 + 1500000 + 50000 + 5000;
        const expectedYield = ((expectedPrize / purchaseAmount) * 100).toFixed(1) + '%';
        expect(result.yield).toBe(expectedYield);
    });

    test('낙첨된 로또는 통계에 포함되지 않는다.', () => {
        const winning = [1, 2, 3, 4, 5, 6];
        const bonus = 7;
        const purchaseAmount = 3000;

        const tickets = [
            new Lotto([10, 11, 12, 13, 14, 15]),
            new Lotto([20, 21, 22, 23, 24, 25]),
            new Lotto([30, 31, 32, 33, 34, 35])
        ];

        const result = ResultService.evaluateResults(tickets, winning, bonus, purchaseAmount);

        expect(result.stats.every(stat => stat.count === 0)).toBe(true);
        expect(result.yield).toBe('0.0%');
    });
});