import Lotto from '../src/model/Lotto.js';
import { MissionUtils } from '@woowacourse/mission-utils';

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickUniqueNumbersInRange);
};

describe('로또 테스트', () => {
  test('로또 클래스에 수동으로 입력한 값을 기준으로 생성한다.', () => {
    const lotto = new Lotto([8, 21, 23, 41, 42, 43]);
    const numbers = lotto.getNumbers();

    expect(numbers).toEqual([8, 21, 23, 41, 42, 43]);
  });

  test('로또 클래스에 랜덤으로 입력한 값을 기준으로 생성한다.', () => {
    mockRandoms([[8, 21, 23, 41, 42, 43]]);
    const lotto = new Lotto();
    const numbers = lotto.getNumbers();

    expect(numbers).toEqual([8, 21, 23, 41, 42, 43]);
  });
});
