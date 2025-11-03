
import LottoCalculator from '../src/LottoCalculator.js';
import { PRIZE_MONEY } from '../src/Constant.js';

const mockLotto = (matchCount, hasBonus) => ({
  match: jest.fn().mockReturnValue(matchCount),
  hasBonus: jest.fn().mockReturnValue(hasBonus),
});

describe('LottoCalculator (당첨 통계 집계) 테스트', () => {
  const winningNumbers = [1, 2, 3, 4, 5, 6];
  const bonusNumber = 7;

  test('5등(3개 일치) 1개, 꽝 1개를 정확히 집계한다.', () => {
    // given
    const lottos = [
      mockLotto(3, false),
      mockLotto(2, false),
    ];

    // when
    const result = LottoCalculator.calculate(
      lottos,
      winningNumbers,
      bonusNumber,
    );

    // then
    expect(result.get(3)).toBe(1);
    expect(result.get(4)).toBe(0);
    expect(result.get(5)).toBe(0);
  });

  test('모든 등수가 1개씩 당첨된 경우를 정확히 집계한다.', () => {
    // given
    const lottos = [
      mockLotto(6, false),
      mockLotto(5, true), 
      mockLotto(5, false),
      mockLotto(4, false),
      mockLotto(3, false),
    ];

    // when
    const result = LottoCalculator.calculate(
      lottos,
      winningNumbers,
      bonusNumber,
    );

    // then
    expect(result.get(6)).toBe(1);
    expect(result.get('BONUS')).toBe(1);
    expect(result.get(5)).toBe(1);
    expect(result.get(4)).toBe(1);
    expect(result.get(3)).toBe(1);
  });

  test('당첨 내역이 없는 경우(모두 꽝) 빈 집계를 반환한다.', () => {
    // given
    const lottos = [
      mockLotto(2, false),
      mockLotto(1, true), 
      mockLotto(0, false),
    ];

    // when
    const result = LottoCalculator.calculate(
      lottos,
      winningNumbers,
      bonusNumber,
    );

    // then
    expect(result.get(3)).toBe(0);
    expect(result.get(4)).toBe(0);
    expect(result.get(5)).toBe(0);
    expect(result.get('BONUS')).toBe(0);
    expect(result.get(6)).toBe(0);
  });
});

describe('LottoCalculator (수익률 계산) 테스트', () => {
  const createStats = (ranks = {}) => {
    const statistics = new Map();
    PRIZE_MONEY.forEach((_, key) => statistics.set(key, 0));
    Object.entries(ranks).forEach(([key, count]) => {
      const rankKey = isNaN(Number(key)) ? key : Number(key);
      statistics.set(rankKey, count);
    });
    return statistics;
  };

  test('8000원 투자, 5000원(5등 1개) 당첨 시, "62.5%"를 반환한다.', () => {
    // given
    const purchaseAmount = 8000;
    const statistics = createStats({ 3: 1 });

    // when
    const returnRate = LottoCalculator.calculateReturnRate(
      statistics,
      purchaseAmount,
    );

    // then
    expect(returnRate).toBe('62.5%');
  });

  test('1000원 투자, 0원 당첨 시, "0.0%"를 반환한다.', () => {
    // given
    const purchaseAmount = 1000;
    const statistics = createStats();

    // when
    const returnRate = LottoCalculator.calculateReturnRate(
      statistics,
      purchaseAmount,
    );

    // then
    expect(returnRate).toBe('0.0%');
  });

  test('1000원 투자, 50000원(4등 1개) 당첨 시, "5000.0%"를 반환한다.', () => {
    // given
    const purchaseAmount = 1000;
    const statistics = createStats({ 4: 1 });

    // when
    const returnRate = LottoCalculator.calculateReturnRate(
      statistics,
      purchaseAmount,
    );

    // then
    expect(returnRate).toBe('5000.0%');
  });

  test('3000원 투자, 5000원(5등 1개) 당첨 시, "166.7%" (반올림)를 반환한다.', () => {
    // given
    const purchaseAmount = 3000;
    const statistics = createStats({ 3: 1 });

    // when
    const returnRate = LottoCalculator.calculateReturnRate(
      statistics,
      purchaseAmount,
    );

    // then
    expect(returnRate).toBe('166.7%');
  });
});