import { Console } from "@woowacourse/mission-utils";

export function CompareVaules(
  generateLotto,
  splitWinngValue,
  bonusValue
) {
  const results = generateLotto.map((lotto) => {
    const compareVaules = lotto.filter((num) =>
      splitWinngValue.includes(num)
    );
    return compareVaules;
  });
  return results;
}

export function CompareCount(compareVaules) {
  const compareCount = compareVaules.length;
  return compareCount;
}
