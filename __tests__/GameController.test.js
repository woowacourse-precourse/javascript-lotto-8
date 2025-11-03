import { MissionUtils } from '@woowacourse/mission-utils';
import GameController from '../src/controller/GameController';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();

    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickUniqueNumbersInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe('GameController 테스트', () => {
    test('사용자 입력에 따른 게임을 진행한다.', async () => {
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
        mockQuestions(['8000', '1,2,3,4,5,6', '7'])
        const logSpy = getLogSpy();
        const logs = [
            '8개를 구매했습니다.',
            '[8, 21, 23, 41, 42, 43]',
            '[3, 5, 11, 16, 32, 38]',
            '[7, 11, 16, 35, 36, 44]',
            '[1, 8, 11, 31, 41, 42]',
            '[13, 14, 16, 38, 42, 45]',
            '[7, 11, 30, 40, 42, 43]',
            '[2, 13, 22, 32, 38, 45]',
            '[1, 3, 5, 14, 22, 45]',
            '3개 일치 (5,000원) - 1개',
            '4개 일치 (50,000원) - 0개',
            '5개 일치 (1,500,000원) - 0개',
            '5개 일치, 보너스 볼 일치 (30,000,000원) - 0개',
            '6개 일치 (2,000,000,000원) - 0개',
            '총 수익률은 62.5%입니다.',
        ];
    
        const controller = new GameController();
        await controller.play()

        logs.forEach(log => {
            expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
        });
    })
})