import { Console } from "@woowacourse/mission-utils";

export function CompareVaules(
  generateLotto,
  splitWinngValue
) {
  const results = generateLotto.map((lotto) => {
    const compareVaules = lotto.filter((num) =>
      splitWinngValue.includes(num)
    );
    Console.print(compareVaules);
    return compareVaules;
  });
  return results;
}

export function CompareCount(compareVaules) {
  const compareCount = compareVaules.length;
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
