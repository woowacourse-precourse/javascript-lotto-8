import LottoEngine from '../../../src/models/LottoEngine';

describe('LottoEngine 클래스 - calculateProfitRate', () => {
  // 소수점 첫째 자리까지 비교
  const PRECISION = 1;

  test('당첨 결과를 계산한다.(예제 테스트 케이스)', () => {
    // given
    const resultStats = { 3: 1, 4: 0, 5: 0, 5.5: 0, 6: 0 };
    const purchaseAmount = 8000;
    const expectedRate = 62.5;

    // when
    const profitRate = LottoEngine.calculateProfitRate(
      resultStats,
      purchaseAmount
    );

    // then
    expect(profitRate).toBeCloseTo(expectedRate, PRECISION);
  });

  test('소수 둘째 자리에서 반올림되어야 한다. (→ 12.6%)', () => {
    // given: 5등 1개(5,000원), 구매금액 39,840원 → 12.556...%
    const resultStats = { 3: 1, 4: 0, 5: 0, 5.5: 0, 6: 0 };
    const purchaseAmount = 39840;
    const expectedRate = 12.6;

    // when
    const profitRate = LottoEngine.calculateProfitRate(
      resultStats,
      purchaseAmount
    );

    // then
    expect(profitRate).toBeCloseTo(expectedRate, PRECISION);
  });

  test('소수 둘째 자리에서 버림되어야 한다. (→ 12.5%)', () => {
    // given: 5등 1개(5,000원), 구매금액 39,841원 → 12.549...%
    const resultStats = { 3: 1, 4: 0, 5: 0, 5.5: 0, 6: 0 };
    const purchaseAmount = 39841;
    const expectedRate = 12.5;

    // when
    const profitRate = LottoEngine.calculateProfitRate(
      resultStats,
      purchaseAmount
    );

    // then
    expect(profitRate).toBeCloseTo(expectedRate, PRECISION);
  });
});
