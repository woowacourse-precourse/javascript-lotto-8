import WinningStrategy from '../src/model/WinningStrategy.js';

describe('등수 판별', () => {
  const win = [1, 2, 3, 4, 5, 6], bonus = 7;
  test('6개 일치: FIRST', () => {
    expect(WinningStrategy.getRank([1, 2, 3, 4, 5, 6], win, bonus))
        .toBe('FIRST');
  });

  test('5개+보너스: SECOND', () => {
    expect(WinningStrategy.getRank([1, 2, 3, 4, 5, 7], win, bonus))
        .toBe('SECOND');
  });

  test('5개: THIRD', () => {
    expect(WinningStrategy.getRank([1, 2, 3, 4, 5, 8], win, bonus))
        .toBe('THIRD');
  });

  test('4개: FOURTH', () => {
    expect(WinningStrategy.getRank([1, 2, 3, 4, 10, 11], win, bonus))
        .toBe('FOURTH');
  });

  test('3개: FIFTH', () => {
    expect(WinningStrategy.getRank([1, 2, 3, 10, 12, 13], win, bonus))
        .toBe('FIFTH');
  });

  test('2개 이하: null', () => {
    expect(WinningStrategy.getRank([1, 2, 8, 9, 10, 11], win, bonus))
        .toBe(null);
  });
});