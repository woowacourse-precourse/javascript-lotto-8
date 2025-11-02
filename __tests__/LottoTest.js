import { ERROR } from '../src/model/constants.js';
import Lotto from '../src/model/Lotto'

describe('로또 클래스 테스트', () => {
  test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow(ERROR.NUM_COUNT);
  });

  // TODO: 테스트가 통과하도록 프로덕션 코드 구현
  test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow(ERROR.DUPLICATE);
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
  test('로또 번호가 범위를 벗어나면 예외가 발생한다.', () => {
    expect(() => {new Lotto([0, 2, 3, 4, 5, 6])}).toThrow(ERROR.RANGE);
  });

  test('getNumbers로 반환값 방어적 복사', () => {
    const lotto = new Lotto([10, 11, 12, 13, 14, 15]);
    const arr = lotto.getNumbers();
    arr[0] = 99;
    expect(lotto.getNumbers()[0]).toBe(10);
  });
});
