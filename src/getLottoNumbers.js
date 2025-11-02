import { Console, MissionUtils } from "@woowacourse/mission-utils";

export function getLottoNumbers() {
  const input = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
  Console.print(input);
  return input.sort((a, b) => a - b);
}
