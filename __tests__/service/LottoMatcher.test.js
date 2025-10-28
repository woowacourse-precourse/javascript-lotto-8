import LottoMatcher from '../../src/service/LottoMatcher.js';
import Lotto from '../../src/domain/Lotto.js';
import WinningNumbers from '../../src/domain/WinningNumbers.js';

describe('LottoMatcher 서비스 클래스', () => {
  describe('match 메서드는', () => {
    test('6개 번호가 일치하면 1등을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FIRST);
    });

    test('5개 일치하고 보너스 번호가 일치하면 2등을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 10]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 10);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.SECOND);
    });

    test('5개 번호가 일치하면 3등을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 10]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.THIRD);
    });

    test('4개 번호가 일치하면 4등을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 10, 11]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FOURTH);
    });

    test('3개 번호가 일치하면 5등을 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 10, 11, 12]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FIFTH);
    });

    test('3개 미만 일치하면 낙첨을 반환한다.', () => {
      // given
      const lotto = new Lotto([10, 11, 12, 13, 14, 15]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const rank = LottoMatcher.match(lotto, winning);

      // then
      expect(rank).toBe(LottoMatcher.RANK.NO_PRIZE);
    });
  });

  describe('countMatches 메서드는', () => {
    test('일치하는 번호 개수를 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 10]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const matchCount = LottoMatcher.countMatches(lotto, winning);

      // then
      expect(matchCount).toBe(5);
    });

    test('일치하는 번호가 없으면 0을 반환한다.', () => {
      // given
      const lotto = new Lotto([10, 11, 12, 13, 14, 15]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const matchCount = LottoMatcher.countMatches(lotto, winning);

      // then
      expect(matchCount).toBe(0);
    });
  });

  describe('checkBonus 메서드는', () => {
    test('보너스 번호가 일치하면 true를 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 10]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 10);

      // when
      const hasBonus = LottoMatcher.checkBonus(lotto, winning);

      // then
      expect(hasBonus).toBe(true);
    });

    test('보너스 번호가 일치하지 않으면 false를 반환한다.', () => {
      // given
      const lotto = new Lotto([1, 2, 3, 4, 5, 10]);
      const winning = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);

      // when
      const hasBonus = LottoMatcher.checkBonus(lotto, winning);

      // then
      expect(hasBonus).toBe(false);
    });
  });

  describe('determineRank 메서드는', () => {
    test('6개 일치 시 1등을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(6, false);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FIRST);
    });

    test('5개 일치 + 보너스 시 2등을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(5, true);

      // then
      expect(rank).toBe(LottoMatcher.RANK.SECOND);
    });

    test('5개 일치 시 3등을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(5, false);

      // then
      expect(rank).toBe(LottoMatcher.RANK.THIRD);
    });

    test('4개 일치 시 4등을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(4, false);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FOURTH);
    });

    test('3개 일치 시 5등을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(3, false);

      // then
      expect(rank).toBe(LottoMatcher.RANK.FIFTH);
    });

    test('3개 미만 일치 시 낙첨을 반환한다.', () => {
      // when
      const rank = LottoMatcher.determineRank(2, false);

      // then
      expect(rank).toBe(LottoMatcher.RANK.NO_PRIZE);
    });
  });
});
