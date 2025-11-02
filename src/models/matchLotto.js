function matchLotto(lotto, winningNumbers) {
  const winningNumbersSet = new Set(winningNumbers.getNumbers());
  const matchingCount = lotto.getNumbers().filter((number) => winningNumbersSet.has(number)).length;
  const bonusMatched = lotto.getNumbers().includes(winningNumbers.getBonusNumber());
  return { matchingCount, bonusMatched };
}

export default matchLotto;
