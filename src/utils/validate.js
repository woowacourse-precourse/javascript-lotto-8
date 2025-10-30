export const isValidLottoLength = (numbers) => numbers.length === 6;

export const isValidLottoNumberRange = (numbers) =>
  numbers.every((value) => value >= 1 && value <= 45);

export const isDuplicate = (numbers) =>
  new Set(numbers).size !== numbers.length;
