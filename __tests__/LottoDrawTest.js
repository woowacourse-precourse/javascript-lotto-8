import LottoDraw from '../src/entity/LottoDraw.js';

describe('LottoDraw 테스트', () => {
  test('당첨 번호 조회', () => {
    const drawNumbers = [1, 2, 3, 4, 5, 6];
    const lottoDraw = new LottoDraw(drawNumbers, 7);

    expect(lottoDraw.getDrawNumbers()).toEqual(drawNumbers);
  });

  test('보너스 번호 조회', () => {
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);

    expect(lottoDraw.getBonusNumber()).toBe(7);
  });

  test.each([
    [[7, 8, 9, 10, 11, 12], 0],
    [[1, 7, 8, 9, 10, 11], 1],
    [[1, 2, 8, 9, 10, 11], 2],
    [[1, 2, 3, 10, 11, 12], 3],
  ])('일치하는 번호 개수 계산', (lottoNumbers, expectedCount) => {
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);

    expect(lottoDraw.countMatches(lottoNumbers)).toBe(expectedCount);
  });

  test.each([
    [[7, 8, 9, 10, 11, 12], true],
    [[1, 2, 3, 4, 5, 7], true],
    [[1, 2, 3, 4, 5, 6], false],
  ])('보너스 번호 포함 여부를 확인', (lottoNumbers, expected) => {
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);

    expect(lottoDraw.hasBonusNumber(lottoNumbers)).toBe(expected);
  });
});
