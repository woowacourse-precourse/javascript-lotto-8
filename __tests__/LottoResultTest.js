import { RANK } from '../src/constants/lotto.js';
import LottoResult from '../src/models/LottoResult.js';

describe('LottoResult 클래스 테스트', () => {
  test('당첨 결과를 객체 형태로 저장한다.', () => {
    const rankCounts = {
      [RANK.FIRST]: 1,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 0,
      [RANK.FOURTH]: 2,
      [RANK.FIFTH]: 3,
    };
    const result = new LottoResult(rankCounts, 115000, 115.0);

    expect(result.rankCounts).toEqual(rankCounts);
    expect(result.rankCounts[RANK.FIRST]).toBe(1);
    expect(result.rankCounts[RANK.FOURTH]).toBe(2);
    expect(result.rankCounts[RANK.FIFTH]).toBe(3);
  });

  test('총 당첨 금액을 반환한다.', () => {
    const rankCounts = {
      [RANK.FIRST]: 0,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 0,
      [RANK.FOURTH]: 1,
      [RANK.FIFTH]: 1,
    };
    const totalPrize = 55000; // 5만원 + 5천원
    const result = new LottoResult(rankCounts, totalPrize, 2750.0);

    expect(result.totalPrize).toBe(55000);
  });

  test('수익률을 반환한다.', () => {
    const rankCounts = {
      [RANK.FIRST]: 0,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 0,
      [RANK.FOURTH]: 0,
      [RANK.FIFTH]: 1,
    };
    const result = new LottoResult(rankCounts, 5000, 62.5);

    expect(result.yieldRate).toBe(62.5);
  });

  test('수익률이 소수점 둘째 자리에서 반올림된다.', () => {
    const rankCounts = {
      [RANK.FIRST]: 0,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 1,
      [RANK.FOURTH]: 0,
      [RANK.FIFTH]: 0,
    };
    // 150만원 / 10,000원 = 150 * 100 = 15,000% -> 소수점 둘째 자리 반올림
    const result = new LottoResult(rankCounts, 1500000, 15000.0);

    expect(result.yieldRate).toBe(15000.0);
  });

  test('낙첨 시 수익률이 0.0%이다.', () => {
    const rankCounts = {
      [RANK.FIRST]: 0,
      [RANK.SECOND]: 0,
      [RANK.THIRD]: 0,
      [RANK.FOURTH]: 0,
      [RANK.FIFTH]: 0,
    };
    const result = new LottoResult(rankCounts, 0, 0.0);

    expect(result.totalPrize).toBe(0);
    expect(result.yieldRate).toBe(0.0);
  });
});
