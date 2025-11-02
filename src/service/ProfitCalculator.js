import { Console } from "@woowacourse/mission-utils";

export function ProfitCalculator(totalPrize, amoutValue) {
  const lottoPaid = Number(amoutValue);
  if (!Number.isFinite(lottoPaid) || lottoPaid <= 0)
    return 0;
  const rate = (totalPrize / lottoPaid) * 100;
  const profit = Math.round(rate * 10) / 10;
  Console.print(profit);
}
