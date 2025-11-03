import {LottoResult} from '../src/models/LottoResult.js';

describe('LottoResult', () => {
    test('당첨 내역을 추가하고 통계를 생성한다.', () => {
        const result = new LottoResult();

        result.add(6, false); // 1등
        result.add(5, true);  // 2등
        result.add(5, false); // 3등
        result.add(4, false); // 4등
        result.add(3, false); // 5등
        result.add(2, false); // 낙첨

        const stats = result.getStatistics();

        expect(stats).toHaveLength(5);
        expect(stats[0]).toEqual({match: 3, prize: 5000, hasBonus: false, count: 1}); // 5등
        expect(stats[1]).toEqual({match: 4, prize: 50000, hasBonus: false, count: 1}); // 4등
        expect(stats[2]).toEqual({match: 5, prize: 1500000, hasBonus: false, count: 1}); // 3등
        expect(stats[3]).toEqual({match: 5, prize: 30000000, hasBonus: true, count: 1}); // 2등
        expect(stats[4]).toEqual({match: 6, prize: 2000000000, hasBonus: false, count: 1}); // 1등
    });

    test('총 당첨 금액을 계산한다.', () => {
        const result = new LottoResult();

        result.add(6, false); // 1등: 2,000,000,000원
        result.add(5, true);  // 2등: 30,000,000원
        result.add(5, false); // 3등: 1,500,000원
        result.add(4, false); // 4등: 50,000원
        result.add(3, false); // 5등: 5,000원

        const expectedTotal = 2000000000 + 30000000 + 1500000 + 50000 + 5000;
        expect(result.getTotalPrize()).toBe(expectedTotal);
    });

    test('낙첨된 로또는 통계에 포함되지 않는다.', () => {
        const result = new LottoResult();

        result.add(2, false); // 낙첨
        result.add(1, false); // 낙첨
        result.add(0, false); // 낙첨

        const stats = result.getStatistics();

        expect(stats.every(stat => stat.count === 0)).toBe(true);
        expect(result.getTotalPrize()).toBe(0);
    });

    test('같은 등수의 당첨이 여러 개 있을 수 있다.', () => {
        const result = new LottoResult();

        result.add(3, false); // 5등
        result.add(3, false); // 5등
        result.add(3, false); // 5등

        const stats = result.getStatistics();
        const fifthPlace = stats.find(stat => stat.match === 3);

        expect(fifthPlace.count).toBe(3);
        expect(result.getTotalPrize()).toBe(15000); // 5000 * 3
    });
});
