import { MissionUtils } from '@woowacourse/mission-utils';
import Game from '../src/Game.js';

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickUniqueNumbersInRange);
};

describe('로또 테스트', () => {
  test('로또 구매 비용에 따라 알맞은 개수만큼 자동 로또를 생성한다.', () => {
    const numbersData = [
      [8, 21, 23, 41, 42, 43],
      [3, 5, 11, 16, 32, 38],
      [7, 11, 16, 35, 36, 44],
      [1, 8, 11, 31, 41, 42],
      [13, 14, 16, 38, 42, 45],
      [7, 11, 30, 40, 42, 43],
      [2, 13, 22, 32, 38, 45],
      [1, 3, 5, 14, 22, 45],
    ];
    mockRandoms(numbersData);
    const game = new Game(8000);
    const lottoes = game.getLottoes();
    const numbersList = lottoes.map((lotto) => (lotto.getNumbers()));

    expect(numbersList).toEqual(numbersData);
  });
});
