import { Console } from "@woowacourse/mission-utils";

export function CompareVaules(
  generateLotto,
  splitWinngValue
) {
  const LottoResults = generateLotto.map((lotto, idx) => {
    const compareVaules = lotto.filter((num) =>
      splitWinngValue.includes(num)
    );
    Console.print(compareVaules);
    return compareVaules;
  });
  return LottoResults;
}

export function CompareCount(compareVaules) {
  if (
    Array.isArray(compareVaules) &&
    Array.isArray(compareVaules[0])
  ) {
    const counts = compareVaules.map((arr, idx) => {
      const len = arr.length;
      Console.print(len);
      return len;
    });
    return counts;
  }

  const compareCount = compareVaules.length;
  Console.print(compareCount);
  return compareCount;
}

export function CheckBonusMatch(
  generateLotto,
  bonusNumber
) {
  const checkBonusMatch = generateLotto.map((lotto) =>
    lotto.includes(Number(bonusNumber))
  );

  return checkBonusMatch;
}
