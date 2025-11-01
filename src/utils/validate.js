import { LOTTO } from '../constant/index.js';

export const isValidLottoLength = (numbers) => numbers.length === LOTTO.LENGTH;

export const isValidLottoNumberRange = (numbers) =>
  numbers.every(
    (value) => value >= LOTTO.RANGE_MIN && value <= LOTTO.RANGE_MAX
  );

export const isDuplicate = (numbers) =>
  new Set(numbers).size !== numbers.length;

export const isPositiveInteger = (value) => {
  const number = Number(value);
  return !Number.isNaN(number) && Number.isInteger(number) && number > 0;
};

export const isDivided = (value, divisor) => {
  const number = Number(value);
  return number % divisor === 0;
};
