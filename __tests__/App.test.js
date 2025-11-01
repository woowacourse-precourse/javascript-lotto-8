import App from '../src/App.js';
import LotteryController from '../src/controller/LotteryController.js';

describe('App 단계별 루프 & 예외/정상 플로우', () => {
  let app, controller;

  beforeEach(() => {
    controller = new LotteryController();
    app = new App(controller);
  });

  it('purchaseAndIssue~inputWinningNumbers~showResult 정상 실행시 결과가 모두 호출된다',
     async () => {
       const mockPurchase = jest.fn().mockResolvedValue();
       const mockInputWinning =
           jest.fn().mockResolvedValue({main: [1, 2, 3, 4, 5, 6], bonus: 7});
       controller.purchaseAndIssue = mockPurchase;
       controller.inputWinningNumbers = mockInputWinning;
       controller.showResult = jest.fn();

       await app.run();

       expect(mockPurchase).toHaveBeenCalledTimes(1);
       expect(mockInputWinning).toHaveBeenCalledTimes(1);
       expect(controller.showResult)
           .toHaveBeenCalledWith([1, 2, 3, 4, 5, 6], 7);
     });

  it('구입금액입력 실패시 해당 부분만 재입력(두 번째 성공)', async () => {
    let called = 0;
    controller.purchaseAndIssue = jest.fn().mockImplementation(() => {
      called += 1;
      if (called === 1) throw new Error('fail');
      return Promise.resolve();
    });
    controller.inputWinningNumbers =
        jest.fn().mockResolvedValue({main: [1, 2, 3, 4, 5, 6], bonus: 7});
    controller.showResult = jest.fn();

    await app.run();

    expect(controller.purchaseAndIssue).toHaveBeenCalledTimes(2);
    expect(controller.inputWinningNumbers).toHaveBeenCalledTimes(1);
    expect(controller.showResult).toHaveBeenCalled();
  });

  it('당첨/보너스 입력 실패 시 해당 부분만 재입력(두 번째 성공)', async () => {
    controller.purchaseAndIssue = jest.fn().mockResolvedValue();
    controller.inputWinningNumbers =
        jest.fn()
            .mockImplementationOnce(() => {
              throw new Error('fail!');
            })
            .mockResolvedValue({main: [1, 2, 3, 4, 5, 6], bonus: 7});
    controller.showResult = jest.fn();

    await app.run();

    expect(controller.purchaseAndIssue).toHaveBeenCalledTimes(1);
    expect(controller.inputWinningNumbers).toHaveBeenCalledTimes(2);
    expect(controller.showResult).toHaveBeenCalled();
  });
});
