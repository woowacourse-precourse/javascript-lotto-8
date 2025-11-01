import { LOTTO, ERROR } from '../model/constants.js';

export function validateAmount(amount) {
  if (!Number.isInteger(amount) || amount < LOTTO.PRICE || amount % LOTTO.PRICE !== 0) {
    throw new Error(ERROR.AMOUNT);
  }
}

export function validateLottoNumbers(nums) {
  if (!Array.isArray(nums) || nums.length !== LOTTO.COUNT) throw new Error(ERROR.NUM_COUNT);
  if (new Set(nums).size !== LOTTO.COUNT) throw new Error(ERROR.DUPLICATE);
  if (!nums.every(n => Number.isInteger(n) && n >= LOTTO.MIN && n <= LOTTO.MAX)) throw new Error(ERROR.RANGE);
}

export function validateBonus(bonus, mainNums) {
  if (!Number.isInteger(bonus) || bonus < LOTTO.MIN || bonus > LOTTO.MAX) throw new Error(ERROR.RANGE);
  if (mainNums.includes(bonus)) throw new Error(ERROR.BONUS_DUP);
}
