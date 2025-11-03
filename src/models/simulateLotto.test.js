import Lotto from '../Lotto.js';
import BonusNumber from '../domains/BonusNumber.js';
import WinningNumbers from '../domains/WinningNumbers.js';
import simulateLotto from './simulateLotto.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';
import RANK from '../constants/rank.js';

describe('simulateLotto', () => {
  test('당첨 로또가 없으면 모든 카운트가 0이고 수익률이 0이다', () => {
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = new BonusNumber(7, [1, 2, 3, 4, 5, 6]);
    const winningNumbers = new WinningNumbers(winningLotto, bonusNumber);
    const issuedLottos = [new Lotto([8, 9, 10, 11, 12, 13]), new Lotto([14, 15, 16, 17, 18, 19])];
    const purchaseAmount = 2000;

    const result = simulateLotto(winningNumbers, issuedLottos, purchaseAmount);
    const counts = result.winningCounts;

    expect(counts.get(RANK.FIRST)).toBe(0);
    expect(counts.get(RANK.SECOND)).toBe(0);
    expect(counts.get(RANK.THIRD)).toBe(0);
    expect(counts.get(RANK.FOURTH)).toBe(0);
    expect(counts.get(RANK.FIFTH)).toBe(0);
    expect(result.earningRate).toBe(0);
  });

  test.each([
    {
      rank: '5등',
      lottoNumbers: [1, 2, 3, 8, 9, 10],
      rankKey: RANK.FIFTH,
      prize: LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT,
    },
    {
      rank: '4등',
      lottoNumbers: [1, 2, 3, 4, 8, 9],
      rankKey: RANK.FOURTH,
      prize: LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT,
    },
    {
      rank: '3등',
      lottoNumbers: [1, 2, 3, 4, 5, 8],
      rankKey: RANK.THIRD,
      prize: LOTTO_CONFIG.THIRD_PRIZE_AMOUNT,
    },
    {
      rank: '2등',
      lottoNumbers: [1, 2, 3, 4, 5, 7],
      rankKey: RANK.SECOND,
      prize: LOTTO_CONFIG.SECOND_PRIZE_AMOUNT,
    },
    {
      rank: '1등',
      lottoNumbers: [1, 2, 3, 4, 5, 6],
      rankKey: RANK.FIRST,
      prize: LOTTO_CONFIG.FIRST_PRIZE_AMOUNT,
    },
  ])('$rank 당첨 시 카운트와 수익률을 올바르게 계산한다', ({ lottoNumbers, rankKey, prize }) => {
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = new BonusNumber(7, [1, 2, 3, 4, 5, 6]);
    const winningNumbers = new WinningNumbers(winningLotto, bonusNumber);
    const issuedLottos = [new Lotto(lottoNumbers)];
    const purchaseAmount = 1000;

    const result = simulateLotto(winningNumbers, issuedLottos, purchaseAmount);
    const expectedRate = (prize / purchaseAmount) * 100;

    expect(result.winningCounts.get(rankKey)).toBe(1);
    expect(result.earningRate).toBe(expectedRate);
  });

  test('여러 등수 당첨 시 카운트와 수익률을 올바르게 계산한다', () => {
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = new BonusNumber(7, [1, 2, 3, 4, 5, 6]);
    const winningNumbers = new WinningNumbers(winningLotto, bonusNumber);
    const issuedLottos = [
      new Lotto([1, 2, 3, 8, 9, 10]),
      new Lotto([1, 2, 3, 4, 8, 9]),
      new Lotto([11, 12, 13, 14, 15, 16]),
    ];
    const purchaseAmount = 3000;

    const result = simulateLotto(winningNumbers, issuedLottos, purchaseAmount);
    const expectedEarnings = LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT + LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT;
    const expectedRate = (expectedEarnings / purchaseAmount) * 100;

    expect(result.winningCounts.get(RANK.FIFTH)).toBe(1);
    expect(result.winningCounts.get(RANK.FOURTH)).toBe(1);
    expect(result.earningRate).toBe(expectedRate);
  });
});
