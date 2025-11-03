import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "../model/Lotto.js";
import WinningNumbers from "../model/WinningNumbers.js";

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

/**
 * 
 * @param {Lotto} lotto 
 * @param {WinningNumbers} winningNumbers 
 */
export function getRank(lotto, winningNumbers) {
  const nums = lotto.getNums();
  const winningNums = winningNumbers.getNums();
  const winningNumSet = new Set(winningNums);
  let correctCnt = 0;

  nums.forEach(num => {
    if (winningNumSet.has(num))
      correctCnt++;
  });

  if (correctCnt < 3) return 0;

  switch (correctCnt) {
    case 3:
      return 5;
    case 4:
      return 4;
    case 5:
      if (isSecond(nums, winningNumbers.getBonusNumber()))
        return 2;
      return 3;
    default:
      return 1;
  }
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
