import { MissionUtils } from '@woowacourse/mission-utils';
import Input from '../src/Input.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();

    return Promise.resolve(input);
  });
};

describe('Input 클래스 테스트', () => {
  describe('readPurchaseAmount() 테스트', () => {
    test('구입 금액이 1000원 단위로 입력되지 않으면 에러를 발생시킨다.', () => {
      const input = ['2100'];
      mockQuestions(input);

      expect(input).toHaveBeenCalledWith(expect.stringContaining('[ERROR] 구입 금액은 1000원 단위로 입력해야 합니다.'));
    });

    test('구입 금액이 1000원 단위로 올바르게 입력되면 입력된 숫자를 반환한다.', async () => {
      const input = ['3000'];
      mockQuestions(input);

      const amount = await Input.readPurchaseAmount();
      expect(amount).toBe(3000);
    });
  });
});
