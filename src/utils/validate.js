import { LOTTO } from '../constant/index.js';

export const isValidLottoLength = (numbers) => numbers.length === LOTTO.LENGTH;

export const isValidLottoNumberRange = (numbers) =>
  numbers.every(
    (value) => value >= LOTTO.RANGE_MIN && value <= LOTTO.RANGE_MAX
  );

export const isDuplicate = (numbers) =>
  new Set(numbers).size !== numbers.length;
