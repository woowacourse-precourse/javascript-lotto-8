import matchLotto from './matchLotto.js';
import WinningStatistics from './WinningStatistics.js';

function simulateLotto(winningNumbers, issuedLottos, purchaseAmount) {
  const statistics = new WinningStatistics(purchaseAmount);

  for (const lotto of issuedLottos) {
    const { matchingCount, bonusMatched } = matchLotto(lotto, winningNumbers);
    statistics.addResult(matchingCount, bonusMatched);
  }
  return {
    winningCounts: statistics.getWinningCounts(),
    earningRate: statistics.getEarningRate(),
  };
}

export default simulateLotto;
