import { Random } from '@woowacourse/mission-utils';

import Lottos from "../src/Lottos";

const mockRandoms = (numbers) => {
  Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, Random.pickUniqueNumbersInRange);
};

describe("Lottos 클래스 테스트", () => {
  test("n 번 추천 횟수를 넣으면 로또 번호이 n개 나온다", () => {
    const count = 8;
    const randoms = [
      [8, 21, 23, 41, 42, 43],
      [3, 5, 11, 16, 32, 38],
      [7, 11, 16, 35, 36, 44],
      [1, 8, 11, 31, 41, 42],
      [13, 14, 16, 38, 42, 45],
      [7, 11, 30, 40, 42, 43],
      [2, 13, 22, 32, 38, 45],
      [1, 3, 5, 14, 22, 45],
    ];

    mockRandoms(randoms);

    const lottosInstance = new Lottos(count);
    const { numbers } = lottosInstance;

    expect(numbers.length).toBe(8);
    expect(numbers).toEqual(randoms);
  });
});
