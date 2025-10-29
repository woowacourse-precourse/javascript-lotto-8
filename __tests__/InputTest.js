import { MissionUtils } from '@woowacourse/mission-utils';
import Input from '../src/Input.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();

    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('Input 클래스 테스트', () => {
  describe('readPurchaseAmount() 테스트', () => {
    test('구입 금액이 1000원 단위로 입력되지 않으면 에러 메시지를 출력하고 재입력 받는다', async () => {
      const logSpy = getLogSpy();
      const inputs = ['2100', 'aa', '0', '2000'];
      mockQuestions(inputs);
      const amount = await Input.readPurchaseAmount();

      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'));

      expect(amount).toBe(2000);
    });

    test('구입 금액이 1000원 단위로 올바르게 입력되면 입력된 숫자를 반환한다.', async () => {
      const input = ['3000'];
      mockQuestions(input);

      const amount = await Input.readPurchaseAmount();
      expect(amount).toBe(3000);
    });
  });
});
