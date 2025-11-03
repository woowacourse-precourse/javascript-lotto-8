import {ResultService} from '../src/services/ResultService.js';
import {Lotto} from '../src/models/Lotto.js';
import {RANKS} from '../src/constants/index.js';

const prizeById = (id) => RANKS.find((r) => r.id === id).prize;

describe('당첨 결과 계산', () => {
    test('일치 개수와 보너스에 따라 등수를 집계한다.', () => {
        const winning = [1, 2, 3, 4, 5, 6];
        const bonus = 7;

        const tickets = [new Lotto([1, 2, 3, 4, 5, 6]), // FIRST
            new Lotto([1, 2, 3, 4, 5, 7]), // SECOND
            new Lotto([1, 2, 3, 4, 5, 8]), // THIRD
            new Lotto([1, 2, 3, 4, 8, 9]), // FOURTH
            new Lotto([1, 2, 3, 7, 8, 9]), // FIFTH
            new Lotto([10, 11, 12, 13, 14, 15]) // NO RANK
        ];

        const result = ResultService.evaluateResults(tickets, winning, bonus);
        const counts = result.getCounts();

        expect(counts.FIRST).toBe(1);
        expect(counts.SECOND).toBe(1);
        expect(counts.THIRD).toBe(1);
        expect(counts.FOURTH).toBe(1);
        expect(counts.FIFTH).toBe(1);

        const expectedTotal = prizeById('FIRST') + prizeById('SECOND') + prizeById('THIRD') + prizeById('FOURTH') + prizeById('FIFTH');

        expect(result.getTotalPrize()).toBe(expectedTotal);
    });
});