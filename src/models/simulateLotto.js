import WinningStatistics from '../domains/WinningStatistics.js';
import matchLotto from './matchLotto.js';

function simulateLotto(winningLotto, bonusNumber, issuedLottos, purchaseAmount) {
  const statistics = new WinningStatistics(purchaseAmount);

  for (const lotto of issuedLottos) {
    const { matchingCount, bonusMatched } = matchLotto(lotto, winningLotto, bonusNumber);
    statistics.addResult(matchingCount, bonusMatched);
  }
  return {
    winningCounts: statistics.getWinningCounts(),
    earningRate: statistics.getEarningRate(),
  };
}

export default simulateLotto;
