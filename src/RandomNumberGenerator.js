import { MissionUtils } from "@woowacourse/mission-utils";
import { LOTTO_RANGE_NUMBER } from "./constants.js";

export const GenerateRandomNumbers = () => {
  return MissionUtils.Random.pickUniqueNumbersInRange(
    LOTTO_RANGE_NUMBER.MIN,
    LOTTO_RANGE_NUMBER.MAX,
    LOTTO_RANGE_NUMBER.LOTTO_NUMBER_COUNT
  ).sort((a, b) => a - b);
};
