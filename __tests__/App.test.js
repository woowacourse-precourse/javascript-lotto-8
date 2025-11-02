import App from '../src/App.js';
import LotteryController from '../src/controller/LotteryController.js';

describe('App 단계별 루프 & 예외/정상 플로우', () => {
  let app, controller;

  beforeEach(() => {
    controller = new LotteryController();
    app = new App(controller);
  });

  it('구입→당첨번호→보너스→결과 정상 흐름', async () => {
    const mockPurchase = jest.fn().mockResolvedValue();
    const mockInputWinning =
        jest.fn().mockResolvedValue({main: [1, 2, 3, 4, 5, 6]});
    const mockInputBonus = jest.fn().mockResolvedValue({bonus: 7});
    controller.purchaseAndIssue = mockPurchase;
    controller.inputWinningNumbers = mockInputWinning;
    controller.inputBonusNumber = mockInputBonus;
    controller.showResult = jest.fn();

    await app.run();

    expect(mockPurchase).toHaveBeenCalledTimes(1);
    expect(mockInputWinning).toHaveBeenCalledTimes(1);
    expect(mockInputBonus).toHaveBeenCalledTimes(1);
    expect(controller.showResult).toHaveBeenCalledWith([1, 2, 3, 4, 5, 6], 7);
  });

  it('구입금액입력 실패시 해당 부분만 재입력(두 번째 성공)', async () => {
    let called = 0;
    controller.purchaseAndIssue = jest.fn().mockImplementation(() => {
      called += 1;
      if (called === 1) throw new Error('fail');
      return Promise.resolve();
    });
    controller.inputWinningNumbers =
        jest.fn().mockResolvedValue({main: [1, 2, 3, 4, 5, 6]});
    controller.inputBonusNumber = jest.fn().mockResolvedValue({bonus: 7});
    controller.showResult = jest.fn();

    await app.run();

    expect(controller.purchaseAndIssue).toHaveBeenCalledTimes(2);
    expect(controller.inputWinningNumbers).toHaveBeenCalledTimes(1);
    expect(controller.inputBonusNumber).toHaveBeenCalledTimes(1);
    expect(controller.showResult).toHaveBeenCalled();
  });

  it('당첨번호 입력 실패시 해당 부분만 재입력(두 번째 성공)', async () => {
    controller.purchaseAndIssue = jest.fn().mockResolvedValue();
    controller.inputWinningNumbers =
        jest.fn()
            .mockImplementationOnce(() => {
              throw new Error('fail!');
            })
            .mockResolvedValue({main: [1, 2, 3, 4, 5, 6]});
    controller.inputBonusNumber = jest.fn().mockResolvedValue({bonus: 7});
    controller.showResult = jest.fn();

    await app.run();

    expect(controller.purchaseAndIssue).toHaveBeenCalledTimes(1);
    expect(controller.inputWinningNumbers).toHaveBeenCalledTimes(2);
    expect(controller.inputBonusNumber).toHaveBeenCalledTimes(1);
    expect(controller.showResult).toHaveBeenCalled();
  });

  it('보너스 입력 실패시 해당 부분만 재입력(두 번째 성공)', async () => {
    controller.purchaseAndIssue = jest.fn().mockResolvedValue();
    controller.inputWinningNumbers =
        jest.fn().mockResolvedValue({main: [1, 2, 3, 4, 5, 6]});
    controller.inputBonusNumber = jest.fn()
                                      .mockImplementationOnce(() => {
                                        throw new Error('bonus fail');
                                      })
                                      .mockResolvedValue({bonus: 7});
    controller.showResult = jest.fn();

    await app.run();

    expect(controller.purchaseAndIssue).toHaveBeenCalledTimes(1);
    expect(controller.inputWinningNumbers).toHaveBeenCalledTimes(1);
    expect(controller.inputBonusNumber).toHaveBeenCalledTimes(2);
    expect(controller.showResult).toHaveBeenCalled();
  });
});
