import LottoGame from './LottoGame.js';
import Lotto from './Lotto.js';

describe('LottoGame 클래스 로직 테스트', () => {
  let lottoGame;

  beforeEach(() => {
    lottoGame = new LottoGame();
    // 모든 테스트에서 공통으로 사용할 당첨 번호/보너스 번호
    const winningNumbers = [1, 2, 3, 4, 5, 6];
    lottoGame.setWinningLotto(winningNumbers);
    lottoGame.setBonusNumber(7);
  });

  describe('등수 판별 (_getRank)', () => {
    test('1등 (6개 일치)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 3, 4, 5, 6]);
      expect(lottoGame._getRank(userLotto)).toBe('FIRST');
    });

    test('2등 (5개 + 보너스 일치)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 3, 4, 5, 7]);
      expect(lottoGame._getRank(userLotto)).toBe('SECOND');
    });

    test('3등 (5개 일치, 보너스 미일치)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 3, 4, 5, 8]);
      expect(lottoGame._getRank(userLotto)).toBe('THIRD');
    });

    test('4등 (4개 일치)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 3, 4, 8, 9]);
      const userLottoBonus = new Lotto([1, 2, 3, 4, 7, 8]); // 4개 일치 + 보너스 일치

      expect(lottoGame._getRank(userLotto)).toBe('FOURTH');
      expect(lottoGame._getRank(userLottoBonus)).toBe('FOURTH');
    });

    test('5등 (3개 일치)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 3, 8, 9, 10]);
      expect(lottoGame._getRank(userLotto)).toBe('FIFTH');
    });

    test('꽝 (2개 이하)을 정확히 판별한다.', () => {
      const userLotto = new Lotto([1, 2, 8, 9, 10, 11]);
      expect(lottoGame._getRank(userLotto)).toBe('NONE');
    });
  });

  describe('calculateStatistics (통계 계산)', () => {
    test('구매한 로또들의 통계를 정확히 집계한다.', () => {
      // Given: 5등 1장, 꽝 2장 구매

      // _getRank를 모의 함수로 교체
      jest
        .spyOn(lottoGame, '_getRank')
        .mockReturnValueOnce('FIFTH') // 5등
        .mockReturnValueOnce('NONE') // 꽝
        .mockReturnValueOnce('NONE'); // 꽝

      lottoGame.buyLottos(3000); // 3장 구매

      // When
      const statistics = lottoGame.calculateStatistics();

      // Then
      expect(statistics).toEqual({
        FIRST: 0,
        SECOND: 0,
        THIRD: 0,
        FOURTH: 0,
        FIFTH: 1,
        NONE: 2,
      });
    });
  });

  describe('calculateProfitRate (수익률 계산)', () => {
    test('구입 금액 8,000원, 5등 1장 당첨 시 수익률 62.5%를 반환한다.', () => {
      // Given
      const purchaseAmount = 8000;
      const statistics = {
        FIRST: 0,
        SECOND: 0,
        THIRD: 0,
        FOURTH: 0,
        FIFTH: 1, // 5등 1장 (5,000원)
      };

      // When
      const profitRate = lottoGame.calculateProfitRate(statistics, purchaseAmount);

      // Then
      expect(profitRate).toBe(62.5);
    });

    test('구입 금액 1,000원, 3등 1장 당첨 시 수익률 150,000.0%를 반환한다.', () => {
      // Given
      const purchaseAmount = 1000;
      const statistics = {
        FIRST: 0,
        SECOND: 0,
        THIRD: 1, // 3등 1장 (1,500,000원)
        FOURTH: 0,
        FIFTH: 0,
      };

      // When
      const profitRate = lottoGame.calculateProfitRate(statistics, purchaseAmount);

      // Then
      expect(profitRate).toBe(150000.0);
    });

    test('당첨금이 0원일 경우 수익률 0%를 반환한다.', () => {
      // Given
      const purchaseAmount = 5000;
      const statistics = {
        FIRST: 0,
        SECOND: 0,
        THIRD: 0,
        FOURTH: 0,
        FIFTH: 0,
      };

      // When
      const profitRate = lottoGame.calculateProfitRate(statistics, purchaseAmount);

      // Then
      expect(profitRate).toBe(0);
    });
  });
});
