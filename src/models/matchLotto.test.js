import Lotto from '../Lotto.js';
import BonusNumber from '../domains/BonusNumber.js';
import WinningNumbers from '../domains/WinningNumbers.js';
import matchLotto from './matchLotto.js';

describe('matchLotto', () => {
  test.each([
    {
      description: '6개 일치',
      lottoNumbers: [1, 2, 3, 4, 5, 6],
      expectedCount: 6,
      expectedBonusMatched: false,
    },
    {
      description: '5개 일치하고, 보너스 일치',
      lottoNumbers: [1, 2, 3, 4, 5, 7],
      expectedCount: 5,
      expectedBonusMatched: true,
    },
    {
      description: '5개 일치하고, 보너스 불일치',
      lottoNumbers: [1, 2, 3, 4, 5, 8],
      expectedCount: 5,
      expectedBonusMatched: false,
    },
    {
      description: '4개 일치',
      lottoNumbers: [1, 2, 3, 4, 8, 9],
      expectedCount: 4,
      expectedBonusMatched: false,
    },
    {
      description: '3개 일치',
      lottoNumbers: [1, 2, 3, 8, 9, 10],
      expectedCount: 3,
      expectedBonusMatched: false,
    },
  ])(
    '$description 시 일치 개수와 보너스 일치 여부를 올바르게 반환한다',
    ({ lottoNumbers, expectedCount, expectedBonusMatched }) => {
      const lotto = new Lotto(lottoNumbers);
      const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
      const bonusNumber = new BonusNumber(7, [1, 2, 3, 4, 5, 6]);
      const winningNumbers = new WinningNumbers(winningLotto, bonusNumber);

      const result = matchLotto(lotto, winningNumbers);

      expect(result.matchingCount).toBe(expectedCount);
      expect(result.bonusMatched).toBe(expectedBonusMatched);
    }
  );
});
