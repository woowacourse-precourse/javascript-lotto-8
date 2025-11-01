import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";

export function makeLotto() {
  const Random = MissionUtils.Random;

  const randomNums = Random.pickUniqueNumbersInRange(1, 45, 6);
  const lottoNums = Array.from(randomNums)
                         .sort((a, b) => a - b);
  const lotto = new Lotto(lottoNums);

  return lotto;
}

/**
 * 
 * @param {Array} nums 
 * @returns 
 */
export function makeLottoByInput(nums) {
  
  nums = nums.map(a => Number(a));

  const lottoNums = Array.from(nums).sort((a, b) => a - b);
  const lotto = new Lotto(lottoNums);

  return lotto;
}
