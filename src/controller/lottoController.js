import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "../model/Lotto.js";
import { RANK } from "../constant/constantValue.js";

export function makeLotto() {
  const Random = MissionUtils.Random;

  const randomNums = Random.pickUniqueNumbersInRange(1, 45, 6);
  const lottoNums = Array.from(randomNums)
                         .sort((a, b) => a - b);
  const lotto = new Lotto(lottoNums);

  return lotto;
}

export function makeLottoByInput(nums) {
  nums = nums.map(a => Number(a));

  const lottoNums = Array.from(nums).sort((a, b) => a - b);
  const lotto = new Lotto(lottoNums);

  return lotto;
}

export function getRank(lotto, winningNumbers) {
  const nums = lotto.getNums();
  const winningNums = winningNumbers.getNums();
  const winningNumSet = new Set(winningNums);
  let correctCnt = 0;

  nums.forEach(num => {
    if (winningNumSet.has(num))
      correctCnt++;
  });

  if (correctCnt < 3) return RANK.NONE;
  if (correctCnt === 3) return RANK.FIFTH;
  if (correctCnt === 4) return RANK.FOURTH;
  if (correctCnt === 6) return RANK.FIRST;

  if (isSecond(lotto.getNums(), winningNumbers.getBonusNumber()))
    return 2;

  return 3;
}

export function isSecond(nums, bonusNum) {
  let result = false;

  nums.forEach(num => {
    if (num === bonusNum) {
      result = true;
    }
  })

  return result;
}
