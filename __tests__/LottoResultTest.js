import LottoResult from '../src/entity/LottoResult.js';
import LottoDraw from '../src/entity/LottoDraw.js';
import Lotto from '../src/entity/Lotto.js';

describe('LottoResult 테스트', () => {
  test.each([
    [6, false, 1],
    [5, true, 2],
    [5, false, 3],
    [4, false, 4],
    [3, false, 5],
    [2, false, null],
    [1, false, null],
    [0, false, null],
  ])('등수 계산', (matchCount, hasBonus, expectedRank) => {
    const lottoResult = new LottoResult(
      [],
      new LottoDraw([1, 2, 3, 4, 5, 6], 7)
    );

    expect(lottoResult.determineRank(matchCount, hasBonus)).toBe(expectedRank);
  });

  test.each([
    [
      // 1등 1개
      [[1, 2, 3, 4, 5, 6]],
      [1, 2, 3, 4, 5, 6],
      7,
      { 1: 1, 2: 0, 3: 0, 4: 0, 5: 0 },
    ],
    [
      // 2등 1개
      [[1, 2, 3, 4, 5, 7]],
      [1, 2, 3, 4, 5, 6],
      7,
      { 1: 0, 2: 1, 3: 0, 4: 0, 5: 0 },
    ],
    [
      // 혼합
      [
        [1, 2, 3, 4, 5, 6], // 1등
        [1, 2, 3, 4, 5, 7], // 2등
        [1, 2, 3, 4, 5, 8], // 3등
        [1, 2, 3, 4, 9, 10], // 4등
        [1, 2, 3, 11, 12, 13], // 5등
        [7, 8, 9, 10, 11, 12], // 꽝
      ],
      [1, 2, 3, 4, 5, 6],
      7,
      { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 },
    ],
    [
      // 모두 꽝
      [
        [7, 8, 9, 10, 11, 12],
        [13, 14, 15, 16, 17, 18],
      ],
      [1, 2, 3, 4, 5, 6],
      7,
      { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    ],
    [
      // 5등 여러 개
      [
        [1, 2, 3, 10, 11, 12],
        [1, 2, 3, 13, 14, 15],
        [1, 2, 3, 16, 17, 18],
      ],
      [1, 2, 3, 4, 5, 6],
      7,
      { 1: 0, 2: 0, 3: 0, 4: 0, 5: 3 },
    ],
  ])(
    '당첨 통계 계산',
    (lottoNumbers, drawNumbers, bonusNumber, expectedCounts) => {
      const lottos = lottoNumbers.map((numbers) => new Lotto(numbers));
      const lottoDraw = new LottoDraw(drawNumbers, bonusNumber);
      const lottoResult = new LottoResult(lottos, lottoDraw);

      expect(lottoResult.getRank()).toEqual(expectedCounts);
    }
  );

  test.each([
    [{ 1: 1, 2: 0, 3: 0, 4: 0, 5: 0 }, 2000000000],
    [{ 1: 0, 2: 1, 3: 0, 4: 0, 5: 0 }, 30000000],
    [{ 1: 0, 2: 0, 3: 1, 4: 0, 5: 0 }, 1500000],
    [{ 1: 0, 2: 0, 3: 0, 4: 1, 5: 0 }, 50000],
    [{ 1: 0, 2: 0, 3: 0, 4: 0, 5: 1 }, 5000],
    [{ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, 0],
    [{ 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 }, 2031555000],
  ])('총 당첨 금액 계산', (ranks, expectedPrize) => {
    const lottoResult = new LottoResult(
      [],
      new LottoDraw([1, 2, 3, 4, 5, 6], 7)
    );
    lottoResult.rank = ranks;

    expect(lottoResult.getPrize()).toBe(expectedPrize);
  });

  test.each([
    [10000, 5000, 50],
    [8000, 5000, 62.5],
    [5000, 0, 0],
  ])('수익률 계산', (purchaseAmount, prize, expectedProfit) => {
    const lottoResult = new LottoResult(
      [],
      new LottoDraw([1, 2, 3, 4, 5, 6], 7)
    );
    lottoResult.getPrize = jest.fn().mockReturnValue(prize);

    expect(lottoResult.calculateProfit(purchaseAmount)).toBe(expectedProfit);
  });

  test('당첨 통계 조회', () => {
    const lottos = [new Lotto([1, 2, 3, 4, 5, 6])];
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const lottoResult = new LottoResult(lottos, lottoDraw);

    const rank = lottoResult.getRank();

    expect(rank).toHaveProperty('1');
    expect(rank).toHaveProperty('2');
    expect(rank).toHaveProperty('3');
    expect(rank).toHaveProperty('4');
    expect(rank).toHaveProperty('5');
  });
});
