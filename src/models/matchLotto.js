function matchLotto(lotto, winningNumbers) {
  const matchingCount = lotto
    .getNumbers()
    .filter((number) => winningNumbers.includes(number)).length;
  const bonusMatched = lotto.getNumbers().includes(winningNumbers.getBonusNumber());
  return { matchingCount, bonusMatched };
}

export default matchLotto;
