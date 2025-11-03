export function calculateTotalPrize(statistics) {
  const { counts, prizes } = statistics;
  let totalPrize = 0;
  prizes.forEach(({ key, amount }) => {
    const n = Number(counts[key] ?? 0);
    totalPrize += n * amount;
  });
  return totalPrize;
}

export function calculateYieldPercentage(statistics, purchaseAmount) {
  const totalPrize = calculateTotalPrize(statistics);
  const yieldRatio = (totalPrize / Number(purchaseAmount)) * 100;
  const rounded = Math.round(yieldRatio * 10) / 10;
  return rounded;
}