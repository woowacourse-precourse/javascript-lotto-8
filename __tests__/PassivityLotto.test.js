import Lotto from '../src/Lotto';

describe('수동 로또 테스트', () => {
  test('로또 클래스에 수동으로 입력한 값으로 생성한다.', () => {
    const lotto = new Lotto([8, 21, 23, 41, 42, 43]);
    const numbers = lotto.getNumbers();

    expect(numbers).toEqual([8, 21, 23, 41, 42, 43]);
  });
});
