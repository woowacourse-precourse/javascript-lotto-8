import Lotto from '../../../src/Lotto';

describe('Lotto 클래스 - countMatches', () => {
  test('일치하는 번호의 개수를 반환해야 한다. — (전부 일치)', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const result = lotto.countMatches([1, 2, 3, 4, 5, 6]);

    // then
    expect(result).toEqual(6);
  });

  test('일치하는 번호의 개수를 반환해야 한다. — (세 개 일치)', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const result = lotto.countMatches([4, 5, 6, 7, 8, 9]);

    // then
    expect(result).toEqual(3);
  });

  test('일치하는 번호의 개수를 반환해야 한다. — (전부 불일치)', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const result = lotto.countMatches([7, 8, 9, 10, 11, 12]);

    // then
    expect(result).toEqual(0);
  });
});
