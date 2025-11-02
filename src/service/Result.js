import { Console } from "@woowacourse/mission-utils";

export function CompareVaules(
  generateLotto,
  splitWinngValue,
  bonusValue
) {
  //   Console.print(generateLotto);
  //   Console.print(splitWinngValue);
  const results = generateLotto.map((lotto) => {
    const match = lotto.filter((num) =>
      splitWinngValue.includes(num)
    );
    Console.print(match);
  });
}
