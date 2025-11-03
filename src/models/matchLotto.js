function matchLotto(lotto, winningLotto, bonusNumber) {
  const winningNumbersSet = new Set(winningLotto.getNumbers());
  const matchingCount = lotto.getNumbers().filter((number) => winningNumbersSet.has(number)).length;
  const bonusMatched = lotto.getNumbers().includes(bonusNumber.getNumber());
  return { matchingCount, bonusMatched };
}

export default matchLotto;
