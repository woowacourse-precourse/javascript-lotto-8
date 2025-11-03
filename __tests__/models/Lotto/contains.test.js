import Lotto from '../../../src/Lotto';

describe('Lotto 클래스 - contains', () => {
  test('입력한 값이 로또 번호 중에 있으면 true를 반환해야 한다.', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const result = lotto.contains(1);

    // then
    expect(result).toEqual(true);
  });

  test('입력한 값이 로또 번호 중에 없으면 false를 반환해야 한다.', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const result = lotto.contains(7);

    // then
    expect(result).toEqual(false);
  });
});
