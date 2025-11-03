import LottoResult from '../src/entity/LottoResult.js';
import LottoDraw from '../src/entity/LottoDraw.js';
import Lotto from '../src/entity/Lotto.js';

describe('LottoResult 테스트', () => {
  test('등수 계산', () => {
    //1등
    const lotto1 = new Lotto([1, 2, 3, 4, 5, 6]);
    const lottoDraw1 = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const result1 = new LottoResult([lotto1], lottoDraw1);
    expect(result1.getRank()[1]).toBe(1);

    //2등
    const lotto2 = new Lotto([1, 2, 3, 4, 5, 7]);
    const lottoDraw2 = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const result2 = new LottoResult([lotto2], lottoDraw2);
    expect(result2.getRank()[2]).toBe(1);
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

  test('수익률 계산 - 1등', () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const result = new LottoResult([lotto], lottoDraw);

    expect(result.calculateProfit(1000)).toBe(200000000);
  });

  test('수익률 계산 - 낙첨', () => {
    const lotto = new Lotto([10, 11, 12, 13, 14, 15]);
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const result = new LottoResult([lotto], lottoDraw);

    expect(result.calculateProfit(1000)).toBe(0);
  });

  test('수익률 계산 - 5등', () => {
    const lotto = new Lotto([1, 2, 3, 10, 11, 12]);
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const result = new LottoResult([lotto], lottoDraw);

    expect(result.calculateProfit(1000)).toBe(500);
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
