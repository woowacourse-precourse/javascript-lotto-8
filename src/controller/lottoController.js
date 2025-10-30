import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";

export function makeLotto() {
  const Random = MissionUtils.Random;

  const x = Random.pickUniqueNumbersInRange(1, 45, 6);
  const nums = Array.from(x, (a) => Number(a))
                    .sort((a, b) => a - b);
  const lotto = new Lotto(nums);

  return lotto;
}
