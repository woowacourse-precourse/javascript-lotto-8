import { MissionUtils } from '@woowacourse/mission-utils';
import InputView from '../src/view/InputView.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();

    return Promise.resolve(input);
  });
};

describe('사용자 입력 테스트', () => {
    test('readInvestment: 로또 구입 금액을 입력받는다.', async () => {
        mockQuestions(['5000']);

        const input = await InputView.readInvestment();
        
        expect(input).toBe('5000');
    }),

    test('readMainGame: 당첨 번호를 입력받는다.', async () => {
        mockQuestions(['1,2,3,4,5,6']);

        const input = await InputView.readMainGame();

        expect(input).toBe('1,2,3,4,5,6');
    }),

    test('readBonusGame: 보너스 번호를 입력받는다.', async () => {
        mockQuestions(['7']);

        const input = await InputView.readBonusGame();

        expect(input).toBe('7');
    })
})