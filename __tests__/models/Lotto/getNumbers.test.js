import Lotto from '../../../src/Lotto';

describe('Lotto 클래스 - getNumbers', () => {
  test('getNumbers는 내부 numbers 배열의 복사본을 반환해야한다.', () => {
    const original = [6, 1, 3, 5, 2, 4];
    const lotto = new Lotto(original);

    const numbers = lotto.getNumbers();

    // 원본 배열 수정 시 영향을 받지 않는지 확인
    numbers.push(99);
    expect(lotto.getNumbers()).not.toContain(99);
  });

  test('getNumbers로 반환된 배열을 수정해도 Lotto 내부 상태는 변하지 않아야 한다.', () => {
    // given
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const copy = lotto.getNumbers();

    // when
    copy[0];

    // then
    expect(lotto.getNumbers()[0]).toBe(1);
  });

  test('getNumbers는 로또 번호를 그대로 반환해야 한다.', () => {
    // given
    // when
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // then
    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
