import LottoDraw from '../src/entity/LottoDraw.js';
import Lotto from '../src/entity/Lotto.js';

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

  test('일치하는 번호 개수 계산', () => {
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const lotto = new Lotto([1, 2, 3, 7, 8, 9]);

    const result = lottoDraw.match(lotto);
    expect(result.matchCount).toBe(3);
  });

  test('보너스 번호 포함 여부', () => {
    const lottoDraw = new LottoDraw([1, 2, 3, 4, 5, 6], 7);
    const lotto = new Lotto([1, 2, 3, 7, 8, 9]);

    const result = lottoDraw.match(lotto);
    expect(result.hasBonus).toBe(true);
  });
});
