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

  describe('readWinningNumbers() 테스트', () => {
    test('정상 입력 시 중복 없이 1~45 사이의 6개 숫자 배열을 반환한다.', async () => {
      const input = ['1,12,15,25,30,32'];
      mockQuestions(input);

      const winningNumbers = await Input.readWinningNumbers();
      expect(winningNumbers).toEqual([1, 12, 15, 25, 30, 32]);
    });

    test('잘못된 입력이 주어지면 에러 메시지를 출력하고 재입력 후 정상 배열을 반환한다.', async () => {
      const logSpy = getLogSpy();
      const inputs = ['a,b,c,d,e,f', '1,2,3,4', '1.2,2,3,4,5,6', '1,1,1,1,2,3', '1,2,3,4,5,6'];
      mockQuestions(inputs);

      const winningNumbers = await Input.readWinningNumbers();

      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'));

      expect(winningNumbers).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  describe('readBonusNumber() 테스트', () => {
    test('정상 입력 시 중복 없이 1~45 사이의 숫자를 반환한다.', async () => {
      const input = ['2'];
      mockQuestions(input);

      const bonusNumber = await Input.readBonusNumber([1, 12, 15, 25, 30, 32]);
      expect(bonusNumber).toBe(2);
    });

    test('잘못된 입력이 주어지면 에러 메시지를 출력하고 재입력 후 정상 입력을 반환한다.', async () => {
      const logSpy = getLogSpy();
      const inputs = ['a', '12', '78', '0', '2'];
      mockQuestions(inputs);

      const bonusNumber = await Input.readBonusNumber([1, 12, 15, 25, 30, 32]);

      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'));

      expect(bonusNumber).toBe(2);
    });
  });
});
