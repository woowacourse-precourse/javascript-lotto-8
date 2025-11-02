export function CompareVaules(
  generateLotto,
  winningNumber
) {
  const winningArrays = generateLotto.map((lotto, idx) => {
    const compareVaules = lotto.filter((num) =>
      winningNumber.includes(num)
    );
    return compareVaules;
  });
  return winningArrays;
}

export function CompareCount(winningArrays) {
  if (
    Array.isArray(winningArrays) &&
    Array.isArray(winningArrays[0])
  ) {
    const counts = winningArrays.map((arr, idx) => {
      const len = arr.length;
      return len;
    });
    return counts;
  }

  const winningCounts = winningArrays.length;
  return winningCounts;
}

export function CheckBonusResult(
  generateLotto,
  bonusNumber
) {
  const bonusResult = generateLotto.map((lotto) =>
    lotto.includes(Number(bonusNumber))
  );

  return bonusResult;
}
