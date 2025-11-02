import {ERROR, LOTTO} from '../model/constants.js';

export function validateAmount(amount) {
  if (!Number.isInteger(amount) || amount < LOTTO.PRICE ||
      amount % LOTTO.PRICE !== 0) {
    throw new Error(ERROR.AMOUNT);
  }
}

export function validateEmptyInput(input) {
  if (input === '') throw new Error(ERROR.EMPTY_INPUT);
}

export function validateLottoNumber(num) {
  if (!Number.isInteger(num) || num < LOTTO.MIN || num > LOTTO.MAX)
    throw new Error(ERROR.RANGE);
}

export function validateLottoNumbers(nums) {
  if (!Array.isArray(nums) || nums.length !== LOTTO.COUNT)
    throw new Error(ERROR.NUM_COUNT);
  if (new Set(nums).size !== LOTTO.COUNT) throw new Error(ERROR.DUPLICATE);
  nums.forEach(n => validateLottoNumber(n));
}

export function validateBonus(bonus, mainNums) {
  validateLottoNumber(bonus);
  if (mainNums.includes(bonus)) throw new Error(ERROR.BONUS_DUP);
}
