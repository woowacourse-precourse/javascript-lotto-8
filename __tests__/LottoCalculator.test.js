
import LottoCalculator from '../src/LottoCalculator.js';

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