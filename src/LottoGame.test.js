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
});
