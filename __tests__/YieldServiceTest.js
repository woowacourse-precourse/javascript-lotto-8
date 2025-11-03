import {YieldService} from '../src/services/YieldService.js';

describe('수익률 계산', () => {
    test.each([[5000, 8000, '62.5%'], [0, 8000, '0.0%'], [8000, 8000, '100.0%'], [2000000000, 8000, '25,000,000.0%'],])('총 상금 %d원, 구입 금액 %d원 → %s', (totalPrize, purchaseAmount, expected) => {
        expect(YieldService.calculate(totalPrize, purchaseAmount)).toBe(expected);
    });

    test('구입 금액이 0이면 0.0%를 반환한다.', () => {
        expect(YieldService.calculate(12345, 0)).toBe('0.0%');
    });
});