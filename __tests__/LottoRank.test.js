import LottoRank from '../src/model/LottoRank.js';

describe('LottoRank 클래스 테스트', () => {
  describe('findRank()', () => {
    test('3개 일치 시 5,000원 등수를 반환한다.', () => {
      const rank = LottoRank.findRank(3, false);
      expect(rank).toEqual({
        label: '3개 일치',
        matchCount: 3,
        hasBonus: false,
        reward: 5_000,
      });
    });

    test('4개 일치 시 50,000원 등수를 반환한다.', () => {
      const rank = LottoRank.findRank(4, false);
      expect(rank).toEqual({
        label: '4개 일치',
        matchCount: 4,
        hasBonus: false,
        reward: 50_000,
      });
    });

    test('5개 일치 시 보너스 번호가 일치하지 않으면 3등(1,500,000원)을 반환한다.', () => {
      const rank = LottoRank.findRank(5, false);
      expect(rank).toEqual({
        label: '5개 일치',
        matchCount: 5,
        hasBonus: false,
        reward: 1_500_000,
      });
    });

    test('5개 일치 + 보너스 번호 일치 시 2등(30,000,000원)을 반환한다.', () => {
      const rank = LottoRank.findRank(5, true);
      expect(rank).toEqual({
        label: '5개 일치, 보너스 볼 일치',
        matchCount: 5,
        hasBonus: true,
        reward: 30_000_000,
      });
    });

    test('6개 일치 시 1등(2,000,000,000원)을 반환한다.', () => {
      const rank = LottoRank.findRank(6, false);
      expect(rank).toEqual({
        label: '6개 일치',
        matchCount: 6,
        hasBonus: false,
        reward: 2_000_000_000,
      });
    });

    test('당첨 조건이 없는 경우 null을 반환한다.', () => {
      const rank = LottoRank.findRank(2, false);
      expect(rank).toBeNull();
    });
  });

  describe('createEmptySummary()', () => {
    test('모든 등수의 label, reward을 포함하고, count가 0인 객체를 생성한다.', () => {
      const summary = LottoRank.createEmptySummary();

      expect(summary).toHaveLength(5);
      summary.forEach((rank) => {
        expect(rank).toHaveProperty('label');
        expect(rank).toHaveProperty('reward');
        expect(rank.count).toBe(0);
      });
    });
  });
});
